'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Stethoscope, ArrowRight, Lock, Mail } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [email, setEmail] = useState('admin@dentalcrm.ba');
    const [password, setPassword] = useState('Admin123!');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await login(email, password);
            router.replace('/');
        } catch {
            setError('Prijava nije uspjela. Provjerite email i lozinku.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="grid min-h-screen bg-[#0D1310] text-gray-100 lg:grid-cols-2 font-sans">
            {/* Lijeva brendirana sekcija */}
            <section className="hidden bg-[#141E19]/90 border-r border-emerald-500/10 p-12 text-white lg:flex lg:flex-col justify-between relative overflow-hidden">
                {/* Pozadinski sjaj */}
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center gap-3 text-lg font-bold relative z-10">
                    <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-extrabold">
                        D
                    </span>
                    <span className="tracking-tight text-white">DentalCRM</span>
                </div>

                <div className="my-auto max-w-md relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-8">
                        <Stethoscope size={36} strokeWidth={1.5} />
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
                        Više vremena za pacijente.
                    </h1>
                    <p className="mt-4 text-base leading-7 text-gray-400">
                        Upravljajte terminima, kartonima i fakturama svoje ordinacije na jednom jasnom i modernom mjestu.
                    </p>
                </div>

                <p className="text-xs font-medium text-emerald-500/60 tracking-wider uppercase relative z-10">
                    DentalCRM · Sarajevo
                </p>
            </section>

            {/* Desna forma za prijavu */}
            <section className="flex items-center justify-center p-6 relative">
                <div className="w-full max-w-md">
                    <form
                        className="w-full rounded-3xl border border-emerald-500/20 bg-[#141E19]/80 backdrop-blur-xl p-8 shadow-2xl sm:p-10"
                        onSubmit={submit}
                    >
                        {/* Logo za mobilne uređaje */}
                        <div className="mb-8 lg:hidden">
                            <div className="flex items-center gap-3 font-bold text-lg">
                                <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                                    D
                                </span>
                                <span className="text-white">DentalCRM</span>
                            </div>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-white">Dobro došli</h1>
                        <p className="mt-2 text-sm text-gray-400">Prijavite se u svoj radni prostor.</p>

                        <div className="mt-8 grid gap-5">
                            <Input
                                label="Email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                            <Input
                                label="Lozinka"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            {error && (
                                <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs font-medium text-red-400 text-center">
                                    {error}
                                </p>
                            )}

                            <Button
                                type="submit"
                                size="lg"
                                disabled={saving}
                                className="w-full mt-2 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-[#0D1310] font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/10 text-sm flex items-center justify-center gap-2 border-none"
                            >
                                <span>{saving ? 'Prijavljivanje…' : 'Prijavi se'}</span>
                                {!saving && <ArrowRight className="w-4 h-4" />}
                            </Button>
                        </div>

                        <div className="mt-8 pt-6 border-t border-emerald-500/10 text-center">
                            <p className="text-xs text-gray-500 font-mono">
                                Demo pristup: <span className="text-emerald-400/80">admin@dentalcrm.ba</span> / <span className="text-emerald-400/80">Admin123!</span>
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}