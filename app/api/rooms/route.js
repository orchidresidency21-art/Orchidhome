import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'rooms.json');

function getRooms() {
    try {
        const fileContents = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (error) {
        return [];
    }
}

function saveRooms(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

export async function GET() {
    return NextResponse.json(getRooms());
}

export async function POST(request) { // For Admin to update prices
    try {
        const body = await request.json();
        // Expect body to be the array of rooms or a single room update
        // For simplicity, let's say admin sends the full list or we handle single update.
        // Let's implement single update by ID.
        const { id, price, name, description, kitchenAvailable, kitchenPrice } = body;

        const rooms = getRooms();
        const index = rooms.findIndex(r => r.id === id);

        if (index !== -1) {
            if (price) rooms[index].price = Number(price);
            if (name) rooms[index].name = name;
            if (description) rooms[index].description = description;
            if (kitchenAvailable !== undefined) rooms[index].kitchenAvailable = kitchenAvailable;
            if (kitchenPrice !== undefined) rooms[index].kitchenPrice = Number(kitchenPrice);
            saveRooms(rooms);
            return NextResponse.json(rooms[index]);
        }

        return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}
