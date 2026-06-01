import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
    const token = request.cookies.get('auth_token')?.value;
    const { pathname } = request.nextUrl;
    
    // ===== MAINTENANCE MODE LOGIC =====
    const MAINTENANCE_MODE = process.env.MAINTENANCE_MODE === 'true';
    
    if (MAINTENANCE_MODE) {
        const isMaintenancePage = pathname.startsWith('/manutencao');
        const isStaticAsset = pathname.startsWith('/_next') || pathname.includes('.');
        const isApiRoute = pathname.startsWith('/api');

        if (!isMaintenancePage && !isStaticAsset && !isApiRoute) {
             const url = request.nextUrl.clone();
             url.pathname = '/manutencao';
             return NextResponse.redirect(url);
        }
    } else {
        // Se a manutenção está desligada e acessar /manutencao, jogar pra home
        if (pathname.startsWith('/manutencao')) {
             const url = request.nextUrl.clone();
             url.pathname = '/';
             return NextResponse.redirect(url);
        }
    }
    // ==================================

    // Public routes that don't require authentication
    // Adicionei /api/auth para garantir que login/out/me funcionem
    const publicRoutes = ['/login', '/public', '/forgot-password', '/reset-password', '/manutencao'];

    // Verifica se é rota pública, rota de API de auth ou arquivo estático
    const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));
    const isApiAuthRoute = pathname.startsWith('/api/auth');
    const isStaticAsset = pathname.startsWith('/_next') || pathname.includes('.');

    if (isPublicRoute || isApiAuthRoute || isStaticAsset) {
        return NextResponse.next();
    }

    if (!token) {
        const url = request.nextUrl.clone();
        url.pathname = '/login';
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
