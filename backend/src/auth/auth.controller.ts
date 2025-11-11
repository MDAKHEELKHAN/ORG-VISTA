// import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
// import { AuthService } from './auth.service';

// @Controller('auth')
// export class AuthController {
//   constructor(private readonly authService: AuthService) {}

//   @Post('login')
//   async login(@Body() body: any) {
//     const { email, password } = body;
//     const employee = await this.authService.validateUser(email, password);
//     if (!employee) {
//       throw new UnauthorizedException('Invalid credentials');
//     }


//     return {
//       message: 'Login successful',
//       email: employee.email,
//       name: employee.name,
//       role: employee.role,
//     };
//   }

//   @Post('signup')
//   async signup(@Body() body: any) {
//     const { name, email, password, role } = body;
//     return this.authService.signup(name, email, password, role);
//   }
// }



import {
  Controller,
  Post,
  Body,
  UnauthorizedException,
  Res,
  Get,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response, Request } from 'express';

import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: any, @Res({ passthrough: true }) res: Response) {
    const { email, password } = body;
    const employee = await this.authService.validateUser(email, password);
    if (!employee) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // create JWT
    const jwt = await this.authService.getJwtForUser(employee);

    // cookie options — keep secure true in production (set via env)
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // false in local dev
      sameSite: 'strict' as const,
      maxAge: 1000 * 60 * 60 * 4, // 4 hours
      path: '/',
    };

    // set httpOnly cookie (this does not change response body)
    res.cookie('token', jwt, cookieOptions);

    // Return same body shape as before (so frontend flow unchanged)
    return {
      message: 'Login successful',
      email: employee.email,
      name: employee.name,
      role: employee.role,
    };
  }

  @Post('signup')
  async signup(@Body() body: any) {
    const { name, email, password, role } = body;
    console.log('Body',body)
    return this.authService.signup(name, email, password, role);
  }

  // NEW: Who am I? — reads JWT from cookie (JwtStrategy will populate req.user)
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async me(@Req() req: Request) {
    // JwtStrategy validate() returns payload; we included name & role in payload
    const user = (req as any).user || {};
    return {
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  // NEW: logout — clear cookie
  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    // clear cookie on client
    res.clearCookie('token', { path: '/' });
    return { message: 'Logged out' };
  }
}
