import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'location.json');

function getLocation() {
    try {
        const fileContents = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (error) {
        return {};
    }
}

function saveLocation(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

export async function GET() {
    return NextResponse.json(getLocation());
}

export async function POST(request) {
    try {
        const body = await request.json();
        saveLocation(body);
        return NextResponse.json(body);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
    }
}
