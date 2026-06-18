import React, { useState, useEffect } from 'react';
import { UserCheck, BookOpen, CreditCard, ShieldCheck, Plus, CheckCircle, RefreshCw, Send, MapPin, Navigation, Compass } from 'lucide-react';

export default function LiveDemo() {
  const [activeRole, setActiveRole] = useState('admin'); // admin, teacher, parent, student
  
  // Teacher state
  const [attendance, setAttendance] = useState([
    { id: 1, name: 'Amit Patel', rollNo: '101', status: 'present' },
    { id: 2, name: 'Sneha Reddy', rollNo: '102', status: 'present' },
    { id: 3, name: 'Rohan Joshi', rollNo: '103', status: 'absent' },
    { id: 4, name: 'Priya Verma', rollNo: '104', status: 'present' },
    { id: 5, name: 'Vikram Singh', rollNo: '105', status: 'present' }
  ]);
  
  const [homeworks, setHomeworks] = useState([
    { subject: 'Mathematics', desc: 'Solve exercises 4.2 & 4.3 in notebook', date: 'Today' },
    { subject: 'Science', desc: 'Read chapter 5 on light reflection', date: 'Yesterday' }
  ]);
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newHomework, setNewHomework] = useState('');

  // Parent/Student state
  const [studentTasks, setStudentTasks] = useState([
    { id: 1, title: 'Maths Chapter 4 assignment submission', completed: false, deadline: 'Today' },
    { id: 2, title: 'English essay on digital learning', completed: true, deadline: 'Passed' },
    { id: 3, title: 'Submit Science laboratory book', completed: false, deadline: 'Tomorrow' }
  ]);
  
  const [feeStatus, setFeeStatus] = useState('unpaid'); // unpaid, paying, paid
  const [busPosition, setBusPosition] = useState(0); // percentage along route (0 to 100)

  // Autoplay bus simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setBusPosition((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const toggleAttendance = (id) => {
    setAttendance(attendance.map(student => 
      student.id === id ? { ...student, status: student.status === 'present' ? 'absent' : 'present' } : student
    ));
  };

  const addHomework = (e) => {
    e.preventDefault();
    if (!newHomework.trim()) return;
    setHomeworks([{ subject: newSubject, desc: newHomework, date: 'Just now' }, ...homeworks]);
    setNewHomework('');
    alert(`Success: Homework published to ${newSubject} class!`);
  };

  const handlePayFee = () => {
    setFeeStatus('paying');
    setTimeout(() => {
      setFeeStatus('paid');
    }, 2000);
  };

  const toggleTask = (id) => {
    setStudentTasks(studentTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Get current bus stop name based on percentage
  const getBusStop = () => {
    if (busPosition < 25) return 'Depot (Start)';
    if (busPosition < 50) return 'Sector 4 Junction';
    if (busPosition < 75) return 'Greenwood Avenue';
    if (busPosition < 98) return 'School Gate';
    return 'Bus Stop E (End Route)';
  };

  // Calculations for Admin Widgets
  const presentCount = attendance.filter(s => s.status === 'present').length;
  const attendanceRate = Math.round((presentCount / attendance.length) * 100);

  return (
    <div className="glass-panel" style={{
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--border-radius-lg)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-lg)',
      marginTop: '2rem'
    }}>
      {/* Role selector head */}
      <div style={{
        backgroundColor: 'var(--bg-tertiary)',
        borderBottom: '1px solid var(--border-color)',
        padding: '1.25rem 2rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            Live ERP Interface Simulator
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Experience real-time system behaviors by toggling the roles below.
          </p>
        </div>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          backgroundColor: 'var(--bg-primary)',
          padding: '0.35rem',
          borderRadius: '10px',
          border: '1px solid var(--border-color)'
        }}>
          {[
            { id: 'admin', label: 'Admin Dashboard', icon: <ShieldCheck size={14} /> },
            { id: 'teacher', label: 'Teacher Portal', icon: <BookOpen size={14} /> },
            { id: 'parent', label: 'Parent App View', icon: <UserCheck size={14} /> },
            { id: 'student', label: 'Student Portal', icon: <Compass size={14} /> }
          ].map((role) => (
            <button
              key={role.id}
              onClick={() => setActiveRole(role.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                backgroundColor: activeRole === role.id ? 'var(--primary)' : 'transparent',
                color: activeRole === role.id ? 'white' : 'var(--text-secondary)'
              }}
            >
              {role.icon}
              {role.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main simulation body */}
      <div className="dashboard-grid">
        {/* Simulator Sidebar */}
        <aside style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-color)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '1.25rem' }}>🏫</span>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Vidyapeeth Academy</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: VP-2026-009</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                Module Modules
              </span>
              {[
                { name: 'Admissions Inquiry', active: activeRole === 'admin' },
                { name: 'Student Information', active: true },
                { name: 'Attendance Registry', active: activeRole === 'teacher' || activeRole === 'admin' },
                { name: 'Fee Collections', active: activeRole === 'parent' || activeRole === 'admin' },
                { name: 'Lesson Planner', active: activeRole === 'teacher' },
                { name: 'Exams & Reports', active: true },
                { name: 'GPS School Bus', active: activeRole === 'parent' || activeRole === 'student' }
              ].map((m, idx) => (
                <div key={idx} style={{
                  padding: '0.6rem 0.85rem',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: m.active ? 600 : 400,
                  color: m.active ? 'var(--primary)' : 'var(--text-muted)',
                  backgroundColor: m.active ? 'rgba(var(--secondary-rgb), 0.06)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: m.active ? 'var(--primary)' : 'transparent' }} />
                  {m.name}
                </div>
              ))}
            </div>
          </div>

          <div style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textAlign: 'center',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-color)'
          }}>
            🔐 Cloud Protected AES-256
          </div>
        </aside>

        {/* Simulator Content Panel */}
        <main style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)', overflowY: 'auto' }}>
          
          {/* ----------------- ADMIN DASHBOARD VIEW ----------------- */}
          {activeRole === 'admin' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Head */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Admin Operations Console</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>School overview, financial ledger, and student indicators.</p>
                </div>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: 'var(--success)',
                  borderRadius: '50px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  ● Live Cloud Status
                </span>
              </div>

              {/* Grid Widgets */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
                {[
                  { label: 'Total Students', value: '1,248', desc: '8 Branches', color: 'var(--primary)' },
                  { label: 'Today Attendance', value: `${attendanceRate}%`, desc: '14 Absent flagged', color: 'var(--success)' },
                  { label: 'Monthly Collection', value: '₹4,85,900', desc: '94% Target met', color: 'var(--accent)' },
                  { label: 'Staff in Duty', value: '86 / 88', desc: '2 Leave requests', color: 'var(--text-primary)' }
                ].map((w, idx) => (
                  <div key={idx} className="glass-panel" style={{
                    padding: '1.25rem',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)'
                  }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{w.label}</p>
                    <h5 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.25rem 0', color: w.color }}>{w.value}</h5>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{w.desc}</p>
                  </div>
                ))}
              </div>

              {/* Visual CSS-based chart */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h5 style={{ fontSize: '0.95rem', marginBottom: '1.5rem', fontWeight: 700 }}>Fee Collections Trend (Last 5 Months)</h5>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  height: '140px',
                  paddingBottom: '20px',
                  borderBottom: '1px solid var(--border-color)',
                  gap: '1rem'
                }}>
                  {[
                    { month: 'Jan', val: 60, col: 'var(--primary)' },
                    { month: 'Feb', val: 75, col: 'var(--primary)' },
                    { month: 'Mar', val: 85, col: 'var(--primary)' },
                    { month: 'Apr', val: 92, col: 'var(--primary)' },
                    { month: 'May', val: 96, col: 'var(--success)' }
                  ].map((bar, idx) => (
                    <div key={idx} style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <div style={{
                        width: '100%',
                        height: `${bar.val}px`,
                        background: `linear-gradient(to top, var(--primary), ${bar.col})`,
                        borderRadius: '4px 4px 0 0',
                        position: 'relative'
                      }}>
                        <span style={{
                          position: 'absolute',
                          top: '-20px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          fontSize: '0.75rem',
                          fontWeight: 700
                        }}>{bar.val}%</span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ----------------- TEACHER PORTAL VIEW ----------------- */}
          {activeRole === 'teacher' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Class Teacher Portal</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Grade 10-A Classroom Administration Panel</p>
              </div>

              {/* Attendance Marker */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Mark Daily Attendance</h5>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                    Attendance: {attendanceRate}% Present
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {attendance.map((student) => (
                    <div key={student.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 1rem',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px'
                    }}>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', width: '30px' }}>#{student.rollNo}</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{student.name}</span>
                      </div>
                      <button 
                        onClick={() => toggleAttendance(student.id)}
                        style={{
                          border: 'none',
                          borderRadius: '4px',
                          padding: '0.3rem 0.85rem',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          backgroundColor: student.status === 'present' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                          color: student.status === 'present' ? 'var(--success)' : 'var(--danger)',
                          border: `1px solid ${student.status === 'present' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
                        }}
                      >
                        {student.status.toUpperCase()}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Homework publisher */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem' }}>Publish New Class Assignment</h5>
                <form onSubmit={addHomework} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '1rem' }}>
                    <select 
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      style={{
                        padding: '0.75rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '0.85rem'
                      }}
                    >
                      <option>Mathematics</option>
                      <option>Science</option>
                      <option>English</option>
                      <option>History</option>
                    </select>
                    <input 
                      type="text" 
                      placeholder="Type details of the assignment / study plan here..."
                      value={newHomework}
                      onChange={(e) => setNewHomework(e.target.value)}
                      style={{
                        padding: '0.75rem 1rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ padding: '0.65rem', alignSelf: 'flex-end', fontSize: '0.85rem' }}>
                    <Plus size={16} /> Publish Announcement
                  </button>
                </form>

                <div style={{ marginTop: '1.5rem' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Recently Published Assignments
                  </p>
                  {homeworks.map((h, idx) => (
                    <div key={idx} style={{
                      padding: '0.75rem',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      marginBottom: '0.5rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{h.subject}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{h.date}</span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)' }}>{h.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ----------------- PARENT APP VIEW ----------------- */}
          {activeRole === 'parent' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Parent Portal Dashboard</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Real-time updates, child tracking, and invoice payments</p>
              </div>

              {/* GPS Bus tracking simulator */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={18} style={{ color: 'var(--danger)' }} />
                    Live School Bus Tracker (Route 12B)
                  </h5>
                  <span style={{
                    padding: '0.2rem 0.5rem',
                    background: 'rgba(59, 130, 246, 0.1)',
                    color: 'var(--primary)',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: 700
                  }}>
                    Active tracking
                  </span>
                </div>
                
                {/* Visual Track */}
                <div style={{
                  height: '8px',
                  background: 'var(--border-color)',
                  borderRadius: '10px',
                  position: 'relative',
                  margin: '2rem 0'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: `${busPosition}%`,
                    transform: 'translateX(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '14px',
                    boxShadow: '0 4px 10px rgba(59, 130, 246, 0.4)',
                    transition: 'left 0.4s linear'
                  }}>
                    🚌
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>Depot</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Stop: {getBusStop()}</span>
                  <span>School Gate</span>
                </div>
              </div>

              {/* Fee pay simulator */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem' }}>Fee Balance & Payments</h5>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'var(--bg-primary)',
                  padding: '1.25rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)'
                }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Term-1 School Tuition Fees</span>
                    <h6 style={{ fontSize: '1.35rem', fontWeight: 800, color: feeStatus === 'paid' ? 'var(--success)' : 'var(--text-primary)' }}>
                      {feeStatus === 'paid' ? '₹0.00' : '₹12,500'}
                    </h6>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {feeStatus === 'paid' ? 'Paid on June 15, 2026' : 'Due Date: June 30, 2026'}
                    </p>
                  </div>
                  
                  {feeStatus === 'unpaid' && (
                    <button onClick={handlePayFee} className="btn btn-primary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}>
                      <CreditCard size={16} /> Pay Online Now
                    </button>
                  )}
                  {feeStatus === 'paying' && (
                    <button disabled style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-muted)',
                      cursor: 'not-allowed',
                      padding: '0.65rem 1.25rem',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      borderRadius: '6px'
                    }}>
                      <RefreshCw size={14} className="animate-float" /> Processing...
                    </button>
                  )}
                  {feeStatus === 'paid' && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--success)',
                      fontWeight: 700,
                      fontSize: '0.9rem'
                    }}>
                      <CheckCircle size={18} /> Receipt Generated
                    </div>
                  )}
                </div>

                {feeStatus === 'paid' && (
                  <div className="animate-slide-up" style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    border: '1px dashed var(--success)',
                    background: 'rgba(16, 185, 129, 0.05)',
                    borderRadius: '6px',
                    fontSize: '0.8rem'
                  }}>
                    <span style={{ fontWeight: 700, color: 'var(--success)' }}>Vidyapeeth Payment Success Receipt</span>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                      <span>Transaction ID: <strong>TXN-87429184</strong></span>
                      <span>Amount Paid: <strong>₹12,500.00</strong></span>
                      <span>Date Ref: <strong>2026-06-15 11:32 AM</strong></span>
                      <span>Paid for: <strong>Student ID: 101 (Amit Patel)</strong></span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ----------------- STUDENT PORTAL VIEW ----------------- */}
          {activeRole === 'student' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Student Portal Portal</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Access homework, schedules, and learning materials</p>
              </div>

              {/* Homework checklists */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem' }}>Your Today Assignments</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {studentTasks.map((task) => (
                    <div 
                      key={task.id} 
                      onClick={() => toggleTask(task.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '0.85rem 1rem',
                        background: task.completed ? 'var(--bg-tertiary)' : 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'opacity var(--transition-fast)'
                      }}
                    >
                      <input 
                        type="checkbox" 
                        checked={task.completed} 
                        onChange={() => {}} // handled by div click
                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                      />
                      <div style={{ flex: 1 }}>
                        <p style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                          textDecoration: task.completed ? 'line-through' : 'none'
                        }}>{task.title}</p>
                        <span style={{
                          fontSize: '0.7rem',
                          color: task.deadline === 'Today' ? 'var(--accent)' : 'var(--text-muted)'
                        }}>Deadline: {task.deadline}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Class Timetable Grid */}
              <div className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem' }}>Today's Class Timetable</h5>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.5rem' }}>
                  {[
                    { period: 'Period 1', time: '08:30 AM', sub: 'Mathematics', teacher: 'Mrs. Sharma' },
                    { period: 'Period 2', time: '09:30 AM', sub: 'Physics Lab', teacher: 'Dr. Patel' },
                    { period: 'Period 3', time: '10:45 AM', sub: 'English', teacher: 'Ms. Iyer' },
                    { period: 'Period 4', time: '11:45 AM', sub: 'Social Studies', teacher: 'Mr. Joshi' }
                  ].map((p, idx) => (
                    <div key={idx} style={{
                      padding: '0.85rem',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      textAlign: 'center'
                    }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>{p.period} ({p.time})</span>
                      <strong style={{ fontSize: '0.8rem', display: 'block', margin: '0.25rem 0', color: 'var(--primary)' }}>{p.sub}</strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{p.teacher}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
