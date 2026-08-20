'use client';
import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { endpoints } from '@/lib/endpoints';
import type { Service } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Spinner } from '@/components/ui/Spinner';
import { Table, Td, Th } from '@/components/ui/Table';
import { formatCurrency } from '@/lib/format';

const blank: Service = { id: '', name: '', code: '', description: '', price: 0, durationMinutes: 30, category: 'Pregledi', isActive: true };
export default function ServicesPage() {
  const [services, setServices] = useState<Service[] | null>(null);
  const [editing, setEditing] = useState<Service | null>(null);
  useEffect(() => { endpoints.services.list().then(setServices); }, []);
  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;
    const data = new FormData(event.currentTarget);
    const service: Service = { ...editing, id: editing.id || `local-${Date.now()}`, name: String(data.get('name')), code: String(data.get('code')), category: String(data.get('category')), description: String(data.get('description')), price: Number(data.get('price')), durationMinutes: Number(data.get('durationMinutes')), isActive: data.get('isActive') === 'true' };
    setServices(current => current ? (current.some(x => x.id === service.id) ? current.map(x => x.id === service.id ? service : x) : [...current, service]) : [service]);
    setEditing(null);
  };
  if (!services) return <Spinner label="Učitavanje usluga"/>;
  return <div className="grid gap-6"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-muted">Cjenovnik ordinacije</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Usluge</h2></div><Button onClick={() => setEditing(blank)}><Plus size={17}/> Nova usluga</Button></div><Card>{services.length ? <Table><thead><tr><Th>Šifra</Th><Th>Naziv usluge</Th><Th>Kategorija</Th><Th>Trajanje</Th><Th>Cijena</Th><Th>Status</Th><Th><span className="sr-only">Radnje</span></Th></tr></thead><tbody>{services.map(s => <tr key={s.id} className="hover:bg-canvas"><Td className="font-mono text-xs text-muted">{s.code}</Td><Td><p className="font-semibold">{s.name}</p><p className="mt-0.5 text-xs text-muted">{s.description}</p></Td><Td>{s.category}</Td><Td>{s.durationMinutes} min</Td><Td className="font-semibold">{formatCurrency(s.price)}</Td><Td><span className={s.isActive ? 'text-sm text-success' : 'text-sm text-muted'}>{s.isActive ? 'Aktivna' : 'Neaktivna'}</span></Td><Td><div className="flex justify-end"><button className="grid size-9 place-items-center rounded-lg text-muted hover:bg-brand-50 hover:text-brand-700" onClick={() => setEditing(s)} aria-label={`Uredi uslugu ${s.name}`}><Pencil size={16}/></button><button className="grid size-9 place-items-center rounded-lg text-muted hover:bg-rose-50 hover:text-danger" onClick={() => setServices(current => current?.filter(x => x.id !== s.id) || [])} aria-label={`Obriši uslugu ${s.name}`}><Trash2 size={16}/></button></div></Td></tr>)}</tbody></Table> : <EmptyState title="Cjenovnik je prazan" description="Dodajte usluge koje nudi vaša ordinacija." action={<Button onClick={() => setEditing(blank)}>Nova usluga</Button>}/>}</Card><Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Uredi uslugu' : 'Nova usluga'}><form className="grid gap-4 p-6" onSubmit={save}><div className="grid gap-4 sm:grid-cols-2"><Input label="Naziv usluge" name="name" defaultValue={editing?.name} required/><Input label="Šifra" name="code" defaultValue={editing?.code} required/><Select label="Kategorija" name="category" defaultValue={editing?.category} options={[{value:'Pregledi',label:'Pregledi'},{value:'Konzervativa',label:'Konzervativa'},{value:'Higijena',label:'Higijena'},{value:'Estetika',label:'Estetika'}]}/><Input label="Cijena (KM)" name="price" type="number" min="0" step="0.01" defaultValue={editing?.price} required/><Input label="Trajanje (minute)" name="durationMinutes" type="number" min="5" step="5" defaultValue={editing?.durationMinutes} required/><Select label="Status" name="isActive" defaultValue={String(editing?.isActive)} options={[{value:'true',label:'Aktivna'},{value:'false',label:'Neaktivna'}]}/><Input label="Opis" name="description" defaultValue={editing?.description} className="sm:col-span-2"/></div><div className="mt-2 flex justify-end gap-2"><Button type="button" variant="secondary" onClick={() => setEditing(null)}>Otkaži</Button><Button type="submit">Sačuvaj uslugu</Button></div></form></Modal></div>;
}
