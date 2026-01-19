import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { writeFile } from 'fs/promises';

const dataPath = path.join(process.cwd(), 'data', 'hero.json');

function getHeroData() {
    try {
        const fileContents = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(fileContents);
    } catch (error) {
        return [];
    }
}

function saveHeroData(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

export async function GET() {
    return NextResponse.json(getHeroData());
}

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');
        const title = formData.get('title');
        const textPosition = formData.get('textPosition');
        const urlParam = formData.get('url');

        let finalUrl = urlParam;

        if (file && file instanceof File) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const filename = `hero-${Date.now()}-${file.name.replace(/\s/g, '_')}`;
            const uploadDir = path.join(process.cwd(), 'public', 'uploads');
            const filePath = path.join(uploadDir, filename);

            await writeFile(filePath, buffer);
            finalUrl = `/uploads/${filename}`;
        } else if (!urlParam) {
            return NextResponse.json({ error: 'Missing File or URL' }, { status: 400 });
        }

        const data = getHeroData();
        const newItem = {
            id: Date.now().toString(),
            url: finalUrl,
            title: title || '',
            textPosition: textPosition || 'center'
        };

        data.push(newItem);
        saveHeroData(data);

        return NextResponse.json(newItem, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
        }

        const data = getHeroData();
        const newData = data.filter(item => item.id !== id);
        saveHeroData(newData);

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
