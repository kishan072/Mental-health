import React, { useState, useEffect } from 'react';

const GratitudeJar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem('gratitudeNotes');
        return saved ? JSON.parse(saved) : [];
    });
    const [newNote, setNewNote] = useState('');

    useEffect(() => {
        localStorage.setItem('gratitudeNotes', JSON.stringify(notes));
    }, [notes]);

    const addNote = (e) => {
        e.preventDefault();
        if (!newNote.trim()) return;
        setNotes([{ id: Date.now(), text: newNote, date: new Date().toLocaleDateString() }, ...notes]);
        setNewNote('');
    };

    return (
        <>
            {/* Jar Button */}
            <div
                onClick={() => setIsOpen(true)}
                className="glass-card"
                style={{
                    cursor: 'pointer',
                    textAlign: 'center',
                    padding: '15px',
                    marginTop: '1.5rem',
                    transition: 'transform 0.2s',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.7))'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                <div style={{ fontSize: '2rem' }}>🫙</div>
                <h4 style={{ margin: '5px 0 0', color: 'hsl(var(--text-main))' }}>Gratitude Jar</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{notes.length} notes collected</p>
            </div>

            {/* Modal Overlay */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(5px)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }} onClick={() => setIsOpen(false)}>

                    <div
                        className="glass-card"
                        style={{ width: '90%', maxWidth: '500px', maxHeight: '80vh', overflowY: 'auto', background: 'hsl(var(--background))' }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3>Your Gratitude Jar</h3>
                            <button onClick={() => setIsOpen(false)} style={{ fontSize: '1.5rem' }}>&times;</button>
                        </div>

                        <form onSubmit={addNote} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            <input
                                type="text"
                                value={newNote}
                                onChange={e => setNewNote(e.target.value)}
                                placeholder="I am grateful for..."
                                style={{
                                    flex: 1,
                                    padding: '10px',
                                    borderRadius: '8px',
                                    border: '1px solid var(--glass-border)',
                                    outline: 'none'
                                }}
                            />
                            <button type="submit" className="btn-primary" style={{ borderRadius: '8px' }}>Add</button>
                        </form>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {notes.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>The jar is empty. Add something!</p>}
                            {notes.map(note => (
                                <div key={note.id} style={{
                                    padding: '12px',
                                    background: 'rgba(255,255,255,0.5)',
                                    borderRadius: '8px',
                                    borderLeft: '4px solid hsl(var(--accent))'
                                }}>
                                    <p style={{ margin: 0 }}>{note.text}</p>
                                    <small style={{ color: 'var(--text-muted)' }}>{note.date}</small>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default GratitudeJar;
