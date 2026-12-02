import { Form, Head, Link, usePage } from '@inertiajs/react';

interface SharedProps {
    name?: string;
    [key: string]: unknown;
}

export default function Register() {
    const { name } = usePage<SharedProps>().props;

    return (
        <>
            <Head title="Register" />

            <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 py-12 text-zinc-900">
                <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
                    <div className="mb-8 text-center">
                        <Link
                            href="/"
                            className="inline-block text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
                        >
                            {name ?? 'Laravel'}
                        </Link>
                        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">Buat akun baru</h1>
                        <p className="mt-1 text-sm text-zinc-500">Daftar untuk mulai menggunakan dashboard aplikasi.</p>
                    </div>

                    <Form action="/register" method="post" className="space-y-5">
                        {({ errors, processing }) => (
                            <>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-zinc-700">
                                        Nama
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        autoFocus
                                        required
                                        placeholder="Nama lengkap"
                                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 shadow-xs transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                                    />
                                    {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-zinc-700">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        required
                                        placeholder="nama@example.com"
                                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 shadow-xs transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                                    />
                                    {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-zinc-700">
                                        Kata Sandi
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        autoComplete="new-password"
                                        required
                                        placeholder="••••••••"
                                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 shadow-xs transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                                    />
                                    {errors.password && (
                                        <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="password_confirmation"
                                        className="block text-sm font-medium text-zinc-700"
                                    >
                                        Konfirmasi Kata Sandi
                                    </label>
                                    <input
                                        id="password_confirmation"
                                        type="password"
                                        name="password_confirmation"
                                        autoComplete="new-password"
                                        required
                                        placeholder="••••••••"
                                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 shadow-xs transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex w-full items-center justify-center rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-zinc-800 focus:ring-2 focus:ring-zinc-900/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? 'Memproses...' : 'Daftar'}
                                </button>
                            </>
                        )}
                    </Form>

                    <p className="mt-6 text-center text-sm text-zinc-500">
                        Sudah punya akun?{' '}
                        <Link href="/login" className="font-medium text-zinc-900 underline underline-offset-4">
                            Masuk
                        </Link>
                    </p>
                </div>

                <p className="mt-6 text-center text-xs text-zinc-500">
                    <Link href="/" className="underline underline-offset-4 transition hover:text-zinc-900">
                        Kembali ke beranda
                    </Link>
                </p>
            </div>
        </>
    );
}
