import { Head, Link, usePage } from '@inertiajs/react';

interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
}

interface Props {
    user: User;
}

interface SharedProps {
    name?: string;
    [key: string]: unknown;
}

export default function Dashboard({ user }: Props) {
    const { name } = usePage<SharedProps>().props;

    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-zinc-50 text-zinc-900">
                <header className="border-b border-zinc-200 bg-white">
                    <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="text-base font-semibold tracking-tight text-zinc-900">
                                {name ?? 'Laravel'}
                            </Link>
                            <nav className="flex items-center gap-4 text-sm">
                                <Link href="/dashboard" className="font-medium text-zinc-900">
                                    Dashboard
                                </Link>
                                <Link href="/" className="text-zinc-500 transition hover:text-zinc-900">
                                    Beranda
                                </Link>
                            </nav>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="hidden text-sm text-zinc-600 sm:inline">{user.name}</span>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900"
                            >
                                Keluar
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                    <div className="mb-8">
                        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
                            Selamat datang, {user.name}!
                        </h1>
                        <p className="mt-1 text-sm text-zinc-500">Anda telah berhasil masuk ke dashboard aplikasi.</p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Nama</p>
                            <p className="mt-2 text-lg font-semibold text-zinc-900">{user.name}</p>
                        </div>

                        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Email</p>
                            <p className="mt-2 truncate text-lg font-semibold text-zinc-900">{user.email}</p>
                        </div>

                        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Status Akun</p>
                            <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                                <span className="size-2 rounded-full bg-emerald-500" />
                                Aktif
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
