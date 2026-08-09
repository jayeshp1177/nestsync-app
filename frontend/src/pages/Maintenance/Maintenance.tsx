import React, { useState } from 'react';
import '../../styles/components/maintenance.css';
import '../../styles/components/expense.css';

// Define the structure of a ticket
interface Ticket {
  id: number;
  title: string;
  location: string;
  description: string;
  priority: string;
  status: 'Open' | 'Resolved';
  reportedBy: string;
  date: string;
}

export default function Maintenance() {
  // 1. State to hold our list of issues
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 1,
      title: 'Leaky Kitchen Faucet',
      location: 'Kitchen',
      description: 'The cold water tap is dripping constantly. Needs a new washer or tightening.',
      priority: 'Medium',
      status: 'Open',
      reportedBy: 'Khushi',
      date: '2 days ago'
    },
    {
      id: 2,
      title: 'WiFi Router Reset',
      location: 'Living Room',
      description: 'Internet was dropping. Called the ISP and got the router rebooted and firmware updated.',
      priority: 'Low',
      status: 'Resolved',
      reportedBy: 'Kunj',
      date: '1 week ago'
    }
  ]);

  // 2. State to hold the form data
  const [formData, setFormData] = useState({
    title: '',
    location: 'Living Room',
    description: '',
    priority: 'High (Urgent/Safety hazard)'
  });

  // Function to handle submitting a new ticket
  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return; // Prevent empty submissions

    const newTicket: Ticket = {
      id: Date.now(), // Generate a unique ID
      ...formData,
      status: 'Open',
      reportedBy: 'Jayesh', // Automatically tagging you as the reporter
      date: 'Just now'
    };

    // Add new ticket to the list
    setTickets([newTicket, ...tickets]);

    // Reset the form
    setFormData({
      title: '',
      location: 'Living Room',
      description: '',
      priority: 'High (Urgent/Safety hazard)'
    });
  };

  // Function to handle marking an issue as resolved
  const handleMarkResolved = (id: number) => {
    setTickets(tickets.map(ticket => 
      ticket.id === id ? { ...ticket, status: 'Resolved' } : ticket
    ));
  };

  return (
    <div className="page-grid">
      
      {/* Left Column: Issue Tracker */}
      <div className="maintenance-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {tickets.map(ticket => (
          <div key={ticket.id} className={`issue-card ${ticket.status === 'Resolved' ? 'resolved' : ''}`}>
            <div className="issue-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h4 style={{ margin: 0 }}>{ticket.title}</h4>
              <span 
                className="issue-status" 
                style={{ 
                  background: ticket.status === 'Open' ? '#fef08a' : '#dcfce7', 
                  color: ticket.status === 'Open' ? '#854d0e' : '#166534',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}
              >
                {ticket.status.toUpperCase()}
              </span>
            </div>
            
            <p className="issue-desc" style={{ color: '#475569', fontSize: '14px', marginBottom: '16px' }}>
              {ticket.description}
            </p>
            
            <div className="issue-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '12px' }}>
              <div className="issue-meta" style={{ color: '#64748b', fontSize: '13px' }}>
                <span>Reported by: {ticket.reportedBy}</span>
                <span style={{ margin: '0 8px' }}>•</span>
                <span>{ticket.date}</span>
              </div>
              
              {ticket.status === 'Open' && (
                <button 
                  className="action-btn-small finish" 
                  onClick={() => handleMarkResolved(ticket.id)}
                  style={{ background: 'transparent', border: '1px solid #22c55e', color: '#16a34a' }}
                >
                  Mark Resolved
                </button>
              )}
            </div>
          </div>
        ))}

      </div>

      {/* Right Column: Report Form */}
      <div className="expense-card" style={{ height: 'fit-content' }}>
        <h3>Report an Issue</h3>
        
        <form className="form-grid" onSubmit={handleSubmitTicket}>
          <div className="form-group">
            <label>Issue Title</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. Broken microwave handle" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <select 
              className="form-control"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            >
              <option>Kitchen</option>
              <option>Bathroom</option>
              <option>Living Room</option>
              <option>Shared Bedroom</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              className="form-control" 
              rows={4} 
              placeholder="Describe the problem in detail..."
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select 
              className="form-control"
              value={formData.priority}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            >
              <option>Low (Annoying but liveable)</option>
              <option>Medium (Needs fixing soon)</option>
              <option>High (Urgent/Safety hazard)</option>
            </select>
          </div>

          <button type="submit" className="save-btn">Submit Ticket</button>
        </form>
      </div>

    </div>
  );
}