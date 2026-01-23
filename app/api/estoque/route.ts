import { NextResponse } from "next/server";
import { findAll } from "@/repositories/estoque.repository";

export async function GET() {
    try {
        const estoque = await findAll();
        return NextResponse.json(estoque);
    } catch (error) {
        console.error("Erro ao buscar estoque:", error);
        return NextResponse.json(
            { message: "Erro ao buscar estado do estoque" },
            { status: 500 }
        );
    }
}
