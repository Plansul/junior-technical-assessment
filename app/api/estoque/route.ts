import { NextRequest, NextResponse } from "next/server";
import { findAll } from "@/repositories/estoque.repository";

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const search = searchParams.get("search") || undefined;
        const status = searchParams.get("status") || undefined;

        const estoque = await findAll({ search, status });
        return NextResponse.json(estoque);
    } catch (error) {
        return NextResponse.json({ message: "Erro ao buscar estoque" }, { status: 500 });
    }
}