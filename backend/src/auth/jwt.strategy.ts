// import { Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { ExtractJwt, Strategy } from 'passport-jwt';

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//   constructor() {
//     super({
//       jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//       ignoreExpiration: false,
//       secretOrKey: process.env.JWT_SECRET || 'defaultSecret',
//     });
//   }

//   async validate(payload: any) {
//     return { userId: payload.sub, role: payload.role };
//   }
// }


import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';

const cookieExtractor = (req: Request) => {
  let token = null;
  if (req && req.cookies && req.cookies['token']) {
    token = req.cookies['token'];
  }
  return token;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: (req: Request) => {
        // Try Authorization header first (existing behavior),
        // then cookie if header absent
        const headerExtractor = ExtractJwt.fromAuthHeaderAsBearerToken();
        const fromHeader = headerExtractor(req as any);
        if (fromHeader) return fromHeader;
        return cookieExtractor(req);
      },
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'defaultSecret',
    });
  }

  async validate(payload: any) {
    // payload contains the claims we signed (sub, email, name, role)
    return { userId: payload.sub, email: payload.email, name: payload.name, role: payload.role };
  }
}
