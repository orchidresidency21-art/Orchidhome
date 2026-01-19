'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Save, Plus, Map, ImageIcon, Home } from 'lucide-react';

export default function AdminPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('rooms');
    const [rooms, setRooms] = useState([]);
    const [gallery, setGallery] = useState([]);
    const [hero, setHero] = useState([]);
    const [location, setLocation] = useState(null);

    // Gallery Form
    const [newMedia, setNewMedia] = useState({ url: '', title: '', type: 'image' });

    // Auth Check
    useEffect(() => {
        const role = localStorage.getItem('user_role');
        if (role !== 'admin') {
            router.push('/login');
        } else {
            fetchRooms();
            fetchGallery();
            fetchHero();
            fetchLocation();
        }
    }, []);

    const fetchRooms = () => fetch('/api/rooms').then(r => r.json()).then(setRooms);
    const fetchGallery = () => fetch('/api/gallery').then(r => r.json()).then(setGallery);
    const fetchHero = () => fetch('/api/hero').then(r => r.json()).then(setHero);
    const fetchLocation = () => fetch('/api/location').then(r => r.json()).then(setLocation);

    // -- Room Handlers --
    const handleRoomChange = (id, field, value) => {
        setRooms(rooms.map(r => r.id === id ? { ...r, [field]: value } : r));
    };

    const saveRoom = async (room) => {
        await fetch('/api/rooms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(room)
        });
        alert('Room updated!');
    };

    // -- Hero Handlers --
    const addHeroSlide = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        await fetch('/api/hero', {
            method: 'POST',
            body: formData
        });

        form.reset();
        fetchHero();
    };

    const deleteHeroSlide = async (id) => {
        if (!confirm('Delete this slide?')) return;
        await fetch(`/api/hero?id=${id}`, { method: 'DELETE' });
        fetchHero();
    };

    // -- Gallery Handlers --
    const addMedia = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        await fetch('/api/gallery', {
            method: 'POST',
            body: formData
        });

        // Reset form but keep image type default
        form.reset();
        // Since reset clears everything, we might want to ensure 'type' is set back if needed, 
        // but default is usually image. 
        setNewMedia({ url: '', title: '', type: 'image' }); // Just to clear state if used elsewhere
        fetchGallery();
    };

    const deleteMedia = async (id) => {
        if (!confirm('Are you sure?')) return;
        await fetch(`/api/gallery?id=${id}`, { method: 'DELETE' });
        fetchGallery();
    };

    // -- Location Handlers --
    const saveLocationData = async (e) => {
        e.preventDefault();
        await fetch('/api/location', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(location)
        });
        alert('Location updated!');
    };

    return (
        <div className="admin-page container">
            <div className="admin-header">
                <h1>Admin Dashboard</h1>
                <button onClick={() => { localStorage.removeItem('user_role'); router.push('/login'); }} className="btn btn-accent">Logout</button>
            </div>

            <div className="tabs">
                <button className={activeTab === 'rooms' ? 'active' : ''} onClick={() => setActiveTab('rooms')}><Home size={18} /> Rooms</button>
                <button className={activeTab === 'hero' ? 'active' : ''} onClick={() => setActiveTab('hero')}><ImageIcon size={18} /> Home Slider</button>
                <button className={activeTab === 'gallery' ? 'active' : ''} onClick={() => setActiveTab('gallery')}><ImageIcon size={18} /> Gallery</button>
                <button className={activeTab === 'location' ? 'active' : ''} onClick={() => setActiveTab('location')}><Map size={18} /> Location</button>
            </div>

            <div className="tab-content">
                {/* ROOMS TAB */}
                {activeTab === 'rooms' && (
                    <div className="rooms-editor">
                        <h2>Manage Room Prices</h2>
                        {rooms.map(room => (
                            <div key={room.id} className="edit-card">
                                <div className="form-group">
                                    <label>Room Name</label>
                                    <input value={room.name} onChange={(e) => handleRoomChange(room.id, 'name', e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <label>Price (₹)</label>
                                    <input type="number" value={room.price} onChange={(e) => handleRoomChange(room.id, 'price', e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea value={room.description} onChange={(e) => handleRoomChange(room.id, 'description', e.target.value)} />
                                </div>

                                <div className="form-row">
                                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input
                                            type="checkbox"
                                            checked={room.kitchenAvailable || false}
                                            onChange={(e) => handleRoomChange(room.id, 'kitchenAvailable', e.target.checked)}
                                            style={{ width: 'auto' }}
                                        />
                                        <label style={{ margin: 0 }}>Kitchen Available</label>
                                    </div>
                                    {room.kitchenAvailable && (
                                        <div className="form-group">
                                            <label>Kitchen Price (₹)</label>
                                            <input
                                                type="number"
                                                value={room.kitchenPrice || 0}
                                                onChange={(e) => handleRoomChange(room.id, 'kitchenPrice', e.target.value)}
                                            />
                                        </div>
                                    )}
                                </div>

                                <button className="btn btn-primary" onClick={() => saveRoom(room)}><Save size={16} /> Save Changes</button>
                            </div>
                        ))}
                    </div>
                )}

                {/* HERO SLIDER TAB */}
                {activeTab === 'hero' && (
                    <div className="gallery-editor">
                        <h2>Home Page Slider</h2>

                        <form onSubmit={addHeroSlide} className="add-media-form">
                            <h3>Add New Slide</h3>
                            <div className="form-row" style={{ flexWrap: 'wrap' }}>
                                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                                    <label>Upload Image</label>
                                    <input type="file" name="file" accept="image/*" />
                                </div>
                                <div className="form-group" style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <span>OR</span>
                                </div>
                                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                                    <label>Image URL</label>
                                    <input name="url" placeholder="https://..." />
                                </div>

                                <input name="title" placeholder="Title / Heading Text" style={{ minWidth: '300px' }} />

                                <select name="textPosition">
                                    <option value="center">Center</option>
                                    <option value="top-left">Top Left</option>
                                    <option value="top-center">Top Center</option>
                                    <option value="top-right">Top Right</option>
                                    <option value="center-left">Center Left</option>
                                    <option value="center-right">Center Right</option>
                                    <option value="bottom-left">Bottom Left</option>
                                    <option value="bottom-center">Bottom Center</option>
                                    <option value="bottom-right">Bottom Right</option>
                                </select>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}><Plus size={16} /> Add Slide</button>
                            </div>
                        </form>

                        <div className="media-list">
                            {hero.map(item => (
                                <div key={item.id} className="media-item">
                                    <img src={item.url} alt={item.title} />
                                    <div className="media-info">
                                        <p>{item.title || 'No Title'}</p>
                                        <button className="btn-icon" onClick={() => deleteHeroSlide(item.id)}><Trash2 color="red" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* GALLERY TAB */}
                {activeTab === 'gallery' && (
                    <div className="gallery-editor">
                        <h2>Gallery Management</h2>

                        <form onSubmit={addMedia} className="add-media-form">
                            <h3>Add New Photo/Video</h3>
                            <div className="form-row" style={{ flexWrap: 'wrap' }}>
                                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                                    <label>Upload Media</label>
                                    <input type="file" name="file" accept="image/*,video/*" />
                                </div>
                                <div className="form-group" style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <span>OR</span>
                                </div>
                                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                                    <label>Media URL</label>
                                    <input name="url" placeholder="URL" />
                                </div>

                                <input name="title" placeholder="Title / Caption" style={{ minWidth: '200px' }} />

                                <select name="type">
                                    <option value="image">Image</option>
                                    <option value="video">Video</option>
                                </select>
                                <button type="submit" className="btn btn-primary"><Plus size={16} /> Add</button>
                            </div>
                        </form>

                        <div className="media-list">
                            {gallery.map(item => (
                                <div key={item.id} className="media-item">
                                    {item.type === 'image' ? (
                                        <img src={item.url} alt={item.title} />
                                    ) : (
                                        <div className="video-thumb">VIDEO: {item.title}</div>
                                    )}
                                    <div className="media-info">
                                        <p>{item.title}</p>
                                        <button className="btn-icon" onClick={() => deleteMedia(item.id)}><Trash2 color="red" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* LOCATION TAB */}
                {activeTab === 'location' && location && (
                    <div className="location-editor">
                        <h2>Update Location Details</h2>
                        <form onSubmit={saveLocationData}>
                            <div className="form-group">
                                <label>Address (Use \n for new lines)</label>
                                <textarea
                                    rows="4"
                                    value={location.address}
                                    onChange={e => setLocation({ ...location, address: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input value={location.phone} onChange={e => setLocation({ ...location, phone: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input value={location.email} onChange={e => setLocation({ ...location, email: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Google Maps Embed URL</label>
                                <input value={location.mapUrl} onChange={e => setLocation({ ...location, mapUrl: e.target.value })} />
                            </div>
                            <button type="submit" className="btn btn-primary"><Save size={16} /> Update Location</button>
                        </form>
                    </div>
                )}
            </div>

            <style jsx>{`
        .admin-page { padding: 2rem 1rem; }
        .admin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .tabs { display: flex; gap: 1rem; margin-bottom: 2rem; border-bottom: 2px solid #eee; padding-bottom: 1rem; }
        .tabs button { background: none; border: none; padding: 0.5rem 1rem; cursor: pointer; display: flex; gap: 0.5rem; align-items: center; font-size: 1.1rem; color: #666; }
        .tabs button.active { color: var(--primary); border-bottom: 2px solid var(--primary); font-weight: bold; }
        
        .edit-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 1.5rem; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; }
        input, textarea, select { width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; }
        
        .add-media-form { background: #f9f9f9; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; }
        .form-row { display: flex; gap: 1rem; }
        .media-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
        .media-item { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .media-item img { width: 100%; height: 150px; object-fit: cover; }
        .video-thumb { width: 100%; height: 150px; background: #333; color: white; display: flex; align-items: center; justify-content: center; }
        .media-info { padding: 0.5rem; display: flex; justify-content: space-between; align-items: center; }
        .btn-icon { background: none; border: none; cursor: pointer; }

        @media (max-width: 600px) {
           .form-row { flex-direction: column; }
        }
      `}</style>
        </div>
    );
}
