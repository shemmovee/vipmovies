
import Link from 'next/link';
import Image from 'next/image';
import { currentUser } from '@/lib/auth';

export default async function Nav() {
  const user = await currentUser();

  return (
    <header className="nav wrap">
      <Link className="brand" href="/">
        <Image
          src="/shem-movee-logo.png"
          alt="ShemMovee"
          width={110}
          height={110}
          priority
          style={{
            width: '110px',
            height: '110px',
            objectFit: 'contain',
            display: 'block'
          }}
        />
      </Link>

      <nav className="navlinks">
        <Link href="/">Home</Link>
        <Link href="/#movies">Movies</Link>
        <Link href="/plans">Plans</Link>

        {user?.role === 'ADMIN' && <Link href="/admin">Admin</Link>}

        {user ? (
          <>
            <span className="muted">{user.name}</span>
            <form action="/api/auth/logout" method="post">
              <button className="btn secondary" type="submit">
                Logout
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login">Sign in</Link>
            <Link className="btn" href="/register">Join now</Link>
          </>
        )}
      </nav>
    </header>
  );
}
