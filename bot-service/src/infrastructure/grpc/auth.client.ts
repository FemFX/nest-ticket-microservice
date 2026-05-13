import { CONFIG } from '@/config';
import { credentials, loadPackageDefinition } from '@grpc/grpc-js';
import { loadSync } from '@grpc/proto-loader';
import { PROTO_PATHS } from '@yrarami-teacinema/contracts';
import type { AuthServiceClient } from '@yrarami-teacinema/contracts/gen/ts/auth'

const packageDef = loadSync(PROTO_PATHS.AUTH, {
	keepCase: false,
	longs: String,
	enums: String,
	defaults: true,
	oneofs: true
})

const proto = loadPackageDefinition(packageDef) as any

export const authClient: AuthServiceClient = new proto.auth.v1.AuthService(CONFIG.AUTH_GRPC_URL, credentials.createInsecure())