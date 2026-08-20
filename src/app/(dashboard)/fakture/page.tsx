'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { endpoints } from '@/lib/endpoints';
import type { Invoice, PagedResult } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Pagination } from '@/components/ui/Pagination';
import { Select } from '@/components/ui/Select';
import { Spinner } from '@/components/ui/Spinner';
import { InvoiceTable } from '@/components/invoices/InvoiceTable';

export default function InvoicesPage() {
    const [data, setData] = useState<PagedResult<Invoice> | null>(null);
    const [status, setStatus] = useState('');
    const [page, setPage] = useState(1);

    useEffect(() => {
        setData(null);
        endpoints.invoices
            .list({ status, page, pageSize: 10 })
            .then((res) => {
                // Dodata provjera: sprečava pucanje ako API vrati null/undefined ili ako items fali
                if (res) {
                    setData({
                        ...res,
                        items: Array.isArray(res.items) ? res.items : [],
                    });
                } else {
                    setData({
                        items: [],
                        page: 1,
                        pageSize: 10,
                        totalCount: 0,
                        totalPages: 1,
                    });
                }
            })
            .catch((err) => {
                console.error('Greška pri učitavanju faktura:', err);
                setData({
                    items: [],
                    page: 1,
                    pageSize: 10,
                    totalCount: 0,
                    totalPages: 1,
                });
            });
    }, [status, page]);

    return (
        <div className="grid gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-sm text-muted">Naplata i finansijski pregled</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight">Fakture</h2>
                </div>
                <Link href="/fakture/nova">
                    <Button>
                        <Plus size={17} /> Nova faktura
                    </Button>
                </Link>
            </div>

            <Card>
                <div className="flex items-end justify-between gap-4 border-b border-line p-4">
                    <div className="w-56">
                        <Select
                            label="Status fakture"
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                setPage(1);
                            }}
                            options={[
                                { value: '', label: 'Svi statusi' },
                                { value: 'Draft', label: 'Nacrt' },
                                { value: 'Sent', label: 'Poslana' },
                                { value: 'PartiallyPaid', label: 'Djelimično plaćena' },
                                { value: 'Paid', label: 'Plaćena' },
                                { value: 'Overdue', label: 'Dospjela' },
                            ]}
                        />
                    </div>
                    <p className="text-sm text-muted">{data?.totalCount || 0} faktura</p>
                </div>

                {!data ? (
                    <Spinner label="Učitavanje faktura" />
                ) : (data?.items?.length || 0) > 0 ? (
                    <>
                        <InvoiceTable invoices={data.items} />
                        <Pagination
                            page={data.page || 1}
                            totalPages={data.totalPages || 1}
                            onChange={setPage}
                        />
                    </>
                ) : (
                    <EmptyState
                        title="Nema faktura"
                        description="Kreirajte prvu fakturu za evidenciju naplate."
                        action={
                            <Link href="/fakture/nova">
                                <Button>Nova faktura</Button>
                            </Link>
                        }
                    />
                )}
            </Card>
        </div>
    );
}