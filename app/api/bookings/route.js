import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const bookingsPath = path.join(process.cwd(), 'data', 'bookings.json');

function getbookings() {
    try {
        if (!fs.existsSync(bookingsPath)) return [];
        const fileContents = fs.readFileSync(bookingsPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (error) {
        return [];
    }
}

function saveBooking(bookings) {
    fs.writeFileSync(bookingsPath, JSON.stringify(bookings, null, 2));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { name, phone, roomId, roomName, checkIn, checkOut, withKitchen, bookingTotal } = body;

        if (!name || !phone || !roomId) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const bookings = getbookings();
        const newBooking = {
            id: Date.now().toString(),
            name,
            phone,
            roomId,
            roomName,
            checkIn,
            checkOut,
            withKitchen: withKitchen || false,
            totalAmount: bookingTotal,
            status: 'Pending',
            timestamp: new Date().toISOString()
        };

        bookings.push(newBooking);
        saveBooking(bookings);

        return NextResponse.json({ success: true, booking: newBooking });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Booking failed' }, { status: 500 });
    }
}
