
import { useState } from 'react';

export default function NameForm({ onAdd }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name" />
      <button>Add</button>
    </form>
  );
}
