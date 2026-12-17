import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  CheckCircle2,
  Clock,
  Download,
  ScanFace,
  Search,
  UserPlus,
  Users
} from 'lucide-react';
import './SmartAttendanceDemo.css';

const SUBJECTS = [
  'Web Development (BCA-301)',
  'DBMS & MySQL (BCA-302)',
  'Data Structures (BCA-303)',
  'Software Engineering (BCA-304)'
];

const INITIAL_STUDENTS = [
  { id: 'BCA2401', name: 'Maitri Thakkar', status: 'Present', confidence: '99.2%', time: '09:02 AM' },
  { id: 'BCA2402', name: 'Aarav Patel', status: 'Present', confidence: '98.4%', time: '09:04 AM' },
  { id: 'BCA2403', name: 'Diya Shah', status: 'Late', confidence: '97.1%', time: '09:14 AM' },
  { id: 'BCA2404', name: 'Rohan Mehta', status: 'Absent', confidence: '—', time: '—' },
  { id: 'BCA2405', name: 'Priya Desai', status: 'Present', confidence: '98.8%', time: '09:05 AM' },
  { id: 'BCA2406', name: 'Karan Joshi', status: 'Absent', confidence: '—', time: '—' }
];

export default function SmartAttendanceDemo() {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [selectedId, setSelectedId] = useState('BCA2404');
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('Ready to verify student face landmarks.');
  const [markAsLate, setMarkAsLate] = useState(false);
  const [search, setSearch] = useState('');
  const [newStudent, setNewStudent] = useState({ id: '', name: '' });

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    setCameraError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Live webcam API is unavailable in this browser. Use AI Face Scan Simulation below.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 40);
      setScanStatus('Live webcam active — position face inside reticle and click Verify Face.');
    } catch {
      setCameraError('Camera permission was declined or unavailable. You can still run the AI Face Scan Simulation!');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
    setScanStatus('Camera stopped. Ready for simulated or live face verification.');
  };

  const runFaceScan = () => {
    if (scanning) return;
    const target = students.find((s) => s.id === selectedId) || students[0];
    if (!target) return;

    setScanning(true);
    setScanStatus(`Detecting face geometry for ${target.name}...`);

    setTimeout(() => {
      setScanStatus(`Extracting 128-D facial landmarks & checking liveness...`);
    }, 550);

    setTimeout(() => {
      const confidence = `${(97 + Math.random() * 2.5).toFixed(1)}%`;
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const nextStatus = markAsLate ? 'Late' : 'Present';

      setStudents((prev) =>
        prev.map((s) =>
          s.id === target.id
            ? { ...s, status: nextStatus, confidence, time: nowStr }
            : s
        )
      );
      setScanning(false);
      setScanStatus(`Verified ${target.name} (${confidence} match) — Marked ${nextStatus} at ${nowStr}.`);
    }, 1250);
  };

  const toggleStatus = (id) => {
    const order = ['Present', 'Late', 'Absent'];
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = order[(order.indexOf(s.status) + 1) % order.length];
        return {
          ...s,
          status: next,
          confidence: next === 'Absent' ? '—' : s.confidence === '—' ? 'Manual' : s.confidence,
          time: next === 'Absent' ? '—' : s.time === '—' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : s.time
        };
      })
    );
  };

  const handleEnroll = (e) => {
    e.preventDefault();
    if (!newStudent.id.trim() || !newStudent.name.trim()) return;
    const entry = {
      id: newStudent.id.trim().toUpperCase(),
      name: newStudent.name.trim(),
      status: 'Absent',
      confidence: '—',
      time: '—'
    };
    setStudents((prev) => [entry, ...prev]);
    setSelectedId(entry.id);
    setNewStudent({ id: '', name: '' });
    setScanStatus(`Enrolled ${entry.name} (${entry.id}). Select & click Verify Face to mark attendance.`);
  };

  const exportCsv = () => {
    const rows = [
      ['Roll No', 'Student Name', 'Subject', 'Status', 'Confidence', 'Check-in Time'],
      ...students.map((s) => [s.id, s.name, subject, s.status, s.confidence, s.time])
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance_${subject.split(' ')[0].toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const presentCount = students.filter((s) => s.status === 'Present').length;
  const lateCount = students.filter((s) => s.status === 'Late').length;
  const absentCount = students.filter((s) => s.status === 'Absent').length;
  const rate = students.length
    ? Math.round(((presentCount + lateCount) / students.length) * 100)
    : 0;

  const filteredStudents = students.filter((s) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
  });

  return (
    <div className="att-page">
      <div className="att-container">
        <div className="att-header">
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 9999, background: 'rgba(6, 182, 212, 0.16)', color: '#67E8F9', fontSize: '0.78rem', fontWeight: 700, marginBottom: 8 }}>
              <ScanFace size={14} />
              Academic Innovation • Face Recognition Attendance
            </span>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
              Smart Attendance System
            </h1>
            <p style={{ color: '#CBD5E1', fontSize: '0.92rem' }}>
              Automated student face verification, live webcam / AI scan simulation, roll-call analytics, and CSV export.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 250 }}>
            <label htmlFor="att-subject" style={{ fontSize: '0.76rem', color: '#94A3B8', fontWeight: 600 }}>
              Active Lecture Session
            </label>
            <select
              id="att-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: '#091124',
                color: '#F8FAFC',
                border: '1px solid rgba(56, 189, 248, 0.35)'
              }}
            >
              {SUBJECTS.map((sub) => (
                <option key={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="att-stats">
          <div className="att-stat">
            <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Total Enrolled</span>
            <div className="att-stat__val" style={{ color: '#60A5FA' }}>{students.length}</div>
          </div>
          <div className="att-stat">
            <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Present</span>
            <div className="att-stat__val" style={{ color: '#34D399' }}>{presentCount}</div>
          </div>
          <div className="att-stat">
            <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Late / Absent</span>
            <div className="att-stat__val" style={{ color: '#FBBF24' }}>
              {lateCount} / {absentCount}
            </div>
          </div>
          <div className="att-stat">
            <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Attendance Rate</span>
            <div className="att-stat__val" style={{ color: '#22D3EE' }}>{rate}%</div>
          </div>
        </div>

        <div className="att-main">
          {/* Left: Biometric Camera / Scanner */}
          <div className="att-scanner-box">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.12rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                <ScanFace size={18} color="#22D3EE" />
                Biometric Face Scanner
              </h2>
              {!cameraActive ? (
                <button type="button" className="btn btn--secondary" style={{ padding: '7px 13px', fontSize: '0.8rem' }} onClick={startCamera}>
                  <Camera size={14} />
                  Start Live Webcam
                </button>
              ) : (
                <button type="button" className="btn btn--outline" style={{ padding: '7px 13px', fontSize: '0.8rem' }} onClick={stopCamera}>
                  <CameraOff size={14} />
                  Stop Camera
                </button>
              )}
            </div>

            <div className="att-viewport">
              {cameraActive ? (
                <video ref={videoRef} autoPlay playsInline muted className="att-video" />
              ) : (
                <div style={{ textAlign: 'center', padding: 20 }}>
                  <ScanFace size={58} color={scanning ? '#22D3EE' : '#60A5FA'} style={{ margin: '0 auto 10px' }} />
                  <p style={{ fontSize: '0.88rem', color: '#CBD5E1' }}>
                    {scanning ? 'Scanning Facial Landmarks...' : 'Simulated AI Face Recognition Viewport'}
                  </p>
                </div>
              )}

              <div className="att-reticle" aria-hidden="true">
                <span className="att-corner att-corner--tl" />
                <span className="att-corner att-corner--tr" />
                <span className="att-corner att-corner--bl" />
                <span className="att-corner att-corner--br" />
                {(scanning || cameraActive) && <div className="att-scan-line" />}
              </div>
            </div>

            {cameraError && (
              <p style={{ fontSize: '0.82rem', color: '#FBBF24' }}>{cameraError}</p>
            )}

            <div style={{ padding: '10px 14px', borderRadius: 12, background: 'rgba(6, 182, 212, 0.12)', border: '1px solid rgba(6, 182, 212, 0.3)', fontSize: '0.85rem', color: '#E0F2FE' }}>
              {scanStatus}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                aria-label="Select student for face scan"
                style={{
                  flex: 1,
                  minWidth: 180,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: '#091124',
                  color: '#F8FAFC',
                  border: '1px solid rgba(148,163,184,0.28)'
                }}
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.id} — {s.name} ({s.status})
                  </option>
                ))}
              </select>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#CBD5E1', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={markAsLate}
                  onChange={(e) => setMarkAsLate(e.target.checked)}
                />
                Late Arrival
              </label>

              <button
                type="button"
                className="btn btn--primary"
                onClick={runFaceScan}
                disabled={scanning}
                style={{ width: '100%' }}
              >
                <ScanFace size={17} />
                {scanning ? 'Verifying Biometrics...' : 'Verify Face & Mark Attendance'}
              </button>
            </div>

            {/* Enroll New Student */}
            <form onSubmit={handleEnroll} style={{ paddingTop: 14, borderTop: '1px solid rgba(148,163,184,0.16)', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <strong style={{ fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                <UserPlus size={15} color="#A78BFA" />
                Enroll Student Face Profile
              </strong>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="Roll No (e.g. BCA2407)"
                  value={newStudent.id}
                  onChange={(e) => setNewStudent((p) => ({ ...p, id: e.target.value }))}
                  style={{ flex: 1, minWidth: 120, padding: '9px 11px', borderRadius: 10, border: '1px solid rgba(148,163,184,0.25)', background: '#091124', color: '#F8FAFC' }}
                  required
                />
                <input
                  type="text"
                  placeholder="Student Full Name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent((p) => ({ ...p, name: e.target.value }))}
                  style={{ flex: 1.5, minWidth: 150, padding: '9px 11px', borderRadius: 10, border: '1px solid rgba(148,163,184,0.25)', background: '#091124', color: '#F8FAFC' }}
                  required
                />
                <button type="submit" className="btn btn--secondary" style={{ padding: '9px 15px', fontSize: '0.82rem' }}>
                  Enroll
                </button>
              </div>
            </form>
          </div>

          {/* Right: Live Attendance Register */}
          <div className="att-table-wrap">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.12rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={18} color="#34D399" />
                Live Attendance Register
              </h2>
              <button type="button" className="btn btn--outline" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={exportCsv}>
                <Download size={14} />
                Export CSV
              </button>
            </div>

            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
              <input
                type="search"
                placeholder="Filter by roll number or student name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px 9px 36px',
                  borderRadius: 10,
                  border: '1px solid rgba(148,163,184,0.22)',
                  background: '#091124',
                  color: '#F8FAFC'
                }}
              />
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="att-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Student</th>
                    <th>Status</th>
                    <th>Match</th>
                    <th>Time</th>
                    <th>Override</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr key={s.id}>
                      <td><strong>{s.id}</strong></td>
                      <td>{s.name}</td>
                      <td>
                        <span
                          className={`att-pill ${
                            s.status === 'Present'
                              ? 'att-pill--present'
                              : s.status === 'Late'
                              ? 'att-pill--late'
                              : 'att-pill--absent'
                          }`}
                        >
                          {s.status === 'Present' && <CheckCircle2 size={12} />}
                          {s.status === 'Late' && <Clock size={12} />}
                          {s.status}
                        </span>
                      </td>
                      <td style={{ color: '#94A3B8' }}>{s.confidence}</td>
                      <td style={{ color: '#94A3B8' }}>{s.time}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn--secondary"
                          style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                          onClick={() => toggleStatus(s.id)}
                        >
                          Cycle
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
