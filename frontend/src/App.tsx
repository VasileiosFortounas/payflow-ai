import { useEffect, useState } from 'react';
import axios from 'axios';
import { DollarSign, Users, Sparkles } from 'lucide-react';

function App() {
  const [payroll, setPayroll] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiInsight, setAiInsight] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8080/calculate-payroll');
        setPayroll(response.data);
      } catch (error) {
        console.error("Connection Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div style={{padding: '50px'}}>Connecting to PayFlow AI...</div>;

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
        <DollarSign color="#16a34a" size={40} />
        <h1 style={{ fontSize: '2rem', color: '#111827' }}>PayFlow AI Dashboard</h1>
      </header>

      <div style={{ marginBottom: '30px' }}>
        <button 
          onClick={async () => {
            setAiInsight("AI is analyzing...");
            const res = await axios.get('http://127.0.0.1:8080/ai-summary');
            setAiInsight(res.data.insight);
          }}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', 
            backgroundColor: '#111827', color: 'white', borderRadius: '8px', 
            border: 'none', cursor: 'pointer', fontWeight: 'bold' 
          }}
        >
          <Sparkles size={18} /> Get AI Insights
        </button>

        {aiInsight && (
          <div style={{ 
            marginTop: '20px', padding: '20px', backgroundColor: '#ecfdf5', 
            border: '1px solid #059669', borderRadius: '12px', color: '#065f46' 
          }}>
            <strong>AI Analysis:</strong> {aiInsight}
          </div>
        )}
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f3f4f6' }}>
            <tr>
              <th style={{ padding: '20px' }}>Employee</th>
              <th style={{ padding: '20px' }}>Gross Pay</th>
              <th style={{ padding: '20px', color: '#16a34a' }}>Net Pay</th>
            </tr>
          </thead>
          <tbody>
            {payroll.map((emp, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '20px' }}><Users size={16} style={{marginRight: '8px'}}/> {emp.name}</td>
                <td style={{ padding: '20px' }}>${emp.gross.toLocaleString()}</td>
                <td style={{ padding: '20px', fontWeight: 'bold', color: '#16a34a' }}>${emp.net.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;