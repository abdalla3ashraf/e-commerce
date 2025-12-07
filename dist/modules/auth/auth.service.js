"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const factory_1 = require("./factory");
const auth_entity_1 = require("./entities/auth.entity");
const index_1 = require("../../models/index");
const index_2 = require("../../common/index");
const bcrypt = __importStar(require("bcrypt"));
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const google_auth_library_1 = require("google-auth-library");
let AuthService = class AuthService {
    configService;
    authFactoryService;
    customerRepository;
    userRepository;
    jwtService;
    oAuth2Client;
    constructor(configService, authFactoryService, customerRepository, userRepository, jwtService, oAuth2Client) {
        this.configService = configService;
        this.authFactoryService = authFactoryService;
        this.customerRepository = customerRepository;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.oAuth2Client = oAuth2Client;
    }
    async register(customer) {
        const customerExist = await this.customerRepository.getOne({ email: customer.email });
        if (customerExist)
            throw new common_1.ConflictException('User already exists');
        const createdCustomer = await this.customerRepository.create(customer);
        await (0, index_2.sendMail)({
            to: customer.email,
            subject: 'Verify your email',
            html: `<h1>Your Otp is ${customer.otp}</h1>`,
        });
        const { password, otp, otpExpiry, ...customerData } = JSON.parse(JSON.stringify(createdCustomer));
        return customerData;
    }
    async login(loginDto) {
        const customer = await this.userRepository.getOne({ email: loginDto.email });
        const isPasswordMatch = await bcrypt.compare(loginDto.password, customer?.password || '');
        if (!customer || !isPasswordMatch)
            throw new common_1.UnauthorizedException('Invalid credentials');
        if (!customer.isVerified)
            throw new common_1.UnauthorizedException('not veryfied Acount');
        const token = await this.jwtService.signAsync({ _id: customer._id, role: auth_entity_1.Customer.name, email: customer.email }, {
            secret: this.configService.get('jwt').SECRET,
            expiresIn: '1d',
        });
        return token;
    }
    async confirmEmail(confirmEmailDto) {
        const userExisr = await this.customerRepository.getOne({ email: confirmEmailDto.email });
        if (!userExisr)
            throw new common_1.NotFoundException('invalid account');
        if (!confirmEmailDto.otp || confirmEmailDto.otp !== userExisr.otp)
            throw new common_1.ConflictException('invalid OTP');
        if (new Date() > userExisr.otpExpiry)
            throw new common_1.ConflictException('otp expired');
        const confermedUserModel = this.customerRepository.findOneAndUpdate({ email: userExisr.email }, {
            isVerified: true,
            $unset: { otp: 1, otpExpiry: 1 },
        }, { new: true });
        const { password, otp, otpExpiry, ...confermedUser } = JSON.parse(JSON.stringify(confermedUserModel));
        return confermedUser;
    }
    async resetPassword(resetPasswordDto) {
        const userExisr = await this.customerRepository.getOne({ email: resetPasswordDto.email });
        if (!userExisr)
            throw new common_1.NotFoundException('invalid account');
        if (!resetPasswordDto.otp || resetPasswordDto.otp !== userExisr.otp)
            throw new common_1.ConflictException('invalid OTP');
        if (new Date() > userExisr.otpExpiry)
            throw new common_1.ConflictException('otp expired');
        const newPasswordHash = await bcrypt.hash(resetPasswordDto.newPassword, 10);
        const confermedUserModel = this.customerRepository.findOneAndUpdate({ email: userExisr.email }, {
            password: newPasswordHash,
            $unset: { otp: 1, otpExpiry: 1 },
        }, { new: true });
        const { password, otp, otpExpiry, ...userData } = JSON.parse(JSON.stringify(confermedUserModel));
        return userData;
    }
    async resendOtp(resendOtpDto) {
        console.log({ email: resendOtpDto.email });
        const userExisr = await this.customerRepository.getOne({ email: resendOtpDto.email });
        if (!userExisr)
            throw new common_1.NotFoundException('invalid account');
        const customerOtp = (0, index_2.generateOtp)().toString();
        const customerOtpExpiry = Date.now();
        const confermedUserModel = await this.customerRepository.findOneAndUpdate({ email: userExisr.email }, {
            otp: customerOtp,
            otpExpiry: customerOtpExpiry,
        }, { new: true });
        await (0, index_2.sendMail)({
            to: userExisr.email,
            subject: 'Verify your email',
            html: `<h1>Your Otp is ${customerOtp}</h1>`,
        });
        const { password, otp, otpExpiry, ...userData } = JSON.parse(JSON.stringify(confermedUserModel));
        return userData;
    }
    async loginWithGoogel(idToken) {
        return 'token';
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        factory_1.AuthFactoryService,
        index_1.CustomerRepository,
        index_1.UserRepository,
        jwt_1.JwtService,
        google_auth_library_1.OAuth2Client])
], AuthService);
//# sourceMappingURL=auth.service.js.map