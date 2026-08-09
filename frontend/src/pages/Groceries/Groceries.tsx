import React, { useState } from 'react';
import { api } from '../../services/api';
import '../../styles/components/expense.css';
import '../../styles/components/chores.css';

// Define the structure of a grocery item
interface GroceryItem {
  id: number;
  title: string;
  category: string;
  quantity: string;
  member: string;
  isBought: boolean;
}

export default function Groceries() {
  // 1. Interactive State for the List
  const [items, setItems] = useState<GroceryItem[]>([
    { id: 1, title: 'Milk (Whole)', category: 'Dairy', quantity: '1 Gallon', member: 'Jayesh', isBought: false },
    { id: 2, title: 'Bananas', category: 'Produce', quantity: '1 Bunch', member: 'Khushi', isBought: false },
    { id: 3, title: 'Paper Towels', category: 'Household', quantity: '6 Rolls', member: 'Kunj', isBought: false },
  ]);

  // 2. Interactive State for the Form
  const [formData, setFormData] = useState({
    title: '',
    category: 'Produce',
    quantity: '',
    member: 'Jayesh' // Default to yourself
  });

  // Helper function to assign emojis based on category
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Produce': return '🍎';
      case 'Dairy': return '🥛';
      case 'Pantry': return '🥫';
      case 'Household': return '🧻';
      default: return '🛒';
    }
  };

  // Function to handle adding a new item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const newItem: GroceryItem = {
      id: Date.now(),
      ...formData,
      isBought: false
    };

    // Add to the top of the list
    setItems([newItem, ...items]);

    // Clear the inputs (but keep the category and member the same for quick multi-adding)
    setFormData({ ...formData, title: '', quantity: '' });
  };

  // Function to toggle an item as bought/unbought
  const toggleBought = (id: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isBought: !item.isBought } : item
    ));
  };

  return (
    <div className="page-grid">
      
      {/* Left Column: The Shopping List */}
      <div className="expense-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Shopping List</h3>
          <span className="assigned-badge" style={{ marginBottom: 0, background: '#e0f2fe', color: '#0369a1' }}>
            {items.filter(i => !i.isBought).length} Items Needed
          </span>
        </div>

        <div className="split-list">
          {items.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Your list is empty!</p>
          ) : (
            items.map(item => (
              <div 
                className="split-item" 
                key={item.id} 
                style={{ 
                  padding: '12px 0',
                  opacity: item.isBought ? 0.6 : 1, // Dim the item if it's bought
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontSize: '24px' }}>
                    {getCategoryIcon(item.category)}
                  </div>
                  <div>
                    <div style={{ 
                      fontWeight: '600', 
                      color: '#0f172a',
                      textDecoration: item.isBought ? 'line-through' : 'none' // Strike through if bought
                    }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '13px', color: '#64748b' }}>
                      {item.quantity} • Added by {item.member}
                    </div>
                  </div>
                </div>
                
                <button 
                  className="action-btn-small" 
                  onClick={() => toggleBought(item.id)}
                  style={{ 
                    background: item.isBought ? '#f1f5f9' : '#dcfce7', 
                    color: item.isBought ? '#64748b' : '#16a34a',
                    border: item.isBought ? '1px solid #cbd5e1' : 'none'
                  }}
                >
                  {item.isBought ? 'Undo' : 'Got it'}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Column: Add Item Form */}
      <div className="expense-card" style={{ height: 'fit-content' }}>
        <h3>Add Groceries</h3>
        <p style={{ color: '#475569', marginBottom: '20px', fontSize: '14px' }}>
          Add items to the shared household shopping list.
        </p>

        <form className="form-grid" onSubmit={handleAddItem}>
          <div className="form-group">
            <label>Item Name</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g., Oat Milk" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g., 2 cartons" 
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                className="form-control"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Produce">Produce</option>
                <option value="Dairy">Dairy</option>
                <option value="Pantry">Pantry</option>
                <option value="Household">Household</option>
              </select>
            </div>

            <div className="form-group">
              <label>Added By</label>
              <select 
                className="form-control"
                value={formData.member}
                onChange={(e) => setFormData({...formData, member: e.target.value})}
              >
                <option value="Jayesh">Jayesh</option>
                <option value="Khushi">Khushi</option>
                <option value="Kunj">Kunj</option>
              </select>
            </div>
          </div>

          <button type="submit" className="save-btn">+ Add to List</button>
        </form>
      </div>

    </div>
  );
}