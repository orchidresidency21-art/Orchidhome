import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const usersPath = path.join(process.cwd(), 'data', 'users.json');

function getUsers() {
    try {
        const fileContents = fs.readFileSync(usersPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (error) {
        return [];
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { username, password } = body;

        const users = getUsers();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            // In a real app, we would set a session cookie here.
            // For this demo, we just return success and the role.
            return NextResponse.json({ success: true, role: user.role });
        }

        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    } catch (error) {
        return NextResponse.json({ error: 'Login failed' }, { status: 500 });
    }
}
