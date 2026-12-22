import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: { headers: request.headers },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return request.cookies.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  // ÖNEMLİ: getUser() yerine getSession() kullanarak hızlı kontrol yapalım
  const { data: { session } } = await supabase.auth.getSession();

  if (request.nextUrl.pathname.startsWith('/admin')) {
    // 1. Oturum yoksa veya mail tanınmıyorsa kov
    if (!session || session.user.email?.toLowerCase() !== "batuhancalnn@gmail.com".toLowerCase()) {
      console.log("MİDDLEWARE ENGELİ: Yetkisiz erişim denemesi!");
      return NextResponse.redirect(new URL('/login', request.url))
    }
    console.log("MİDDLEWARE ONAYI: Admin içeri alınıyor.");
  }

  return response
}

export const config = {
  matcher: ['/admin/:path*'],
}