'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { govResources } from '@/data/govResources';
import { fetchPythonClassifierResult, type PythonClassifierResult } from '@/lib/pythonClassifier';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ShieldCheck, Brain, TrendingUp, Database, Layers, CheckCircle2, Target, GitCompare, AlertCircle, RefreshCw } from 'lucide-react';

const COLORS = ['#16a34a', '#2563eb', '#dc2626', '#ca8a04', '#7c3aed', '#6b7280'];
const PIE_COLORS = ['#16a34a', '#2563eb', '#dc2626', '#ca8a04', '#7c3aed'];

export default function AdminPage() {
  const [pyData, setPyData] = useState<PythonClassifierResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    const result = await fetchPythonClassifierResult();
    if (result.error) {
      setError(result.error);
    }
    setPyData(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const byCategory: Record<string, number> = {};
  const bySubcategory: Record<string, number> = {};
  govResources.forEach(r => {
    byCategory[r.category] = (byCategory[r.category] || 0) + 1;
    bySubcategory[r.subcategory] = (bySubcategory[r.subcategory] || 0) + 1;
  });

  const categoryData = Object.entries(byCategory).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));
  const subcategoryData = Object.entries(bySubcategory).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));

  const getBest = (metric: string): string => {
    if (!pyData?.models.length) return '';
    const byMetric: Record<string, number> = {};
    for (const m of pyData.models) {
      byMetric[m.name] = metric === 'cat'
        ? m.category_accuracy
        : metric === 'sub'
          ? m.subcategory_accuracy
          : m.cv_category_mean;
    }
    const best = Object.entries(byMetric).sort((a, b) => b[1] - a[1])[0];
    return best ? best[0] : '';
  };

  return (
    <div>
      <div className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 text-white px-4 sm:px-8 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck size={24} />
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-gray-300 text-sm sm:text-base">
            Python ML model analytics &mdash; scikit-learn (TfidfVectorizer + LogisticRegression / NaiveBayes / KNN)
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 space-y-6">
        <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl p-3">
          <div className="flex items-center gap-2 text-sm text-blue-800">
            <Database size={16} />
            <span>
              <strong>Data source:</strong> Python classifier (sklearn) running on {pyData?.total_csv_entries || 0} CSV entries ({pyData?.india_entries || 0} India entries) &bull;
              Trained on {pyData?.training_examples || 0} keyword patterns, tested on {pyData?.testing_examples || 0}
            </span>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs bg-white border border-blue-300 rounded-lg px-3 py-1.5 text-blue-700 hover:bg-blue-50 disabled:opacity-50"
          >
            <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Running...' : 'Re-run'}
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">
            <AlertCircle size={16} />
            <span>Python model unavailable: {error}. Showing cached/govResources data where available.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<Database size={20} className="text-green-600" />} bg="bg-green-100" label="Total Resources" value={String(govResources.length)} />
          <StatCard icon={<Layers size={20} className="text-blue-600" />} bg="bg-blue-100" label="Python Training Samples" value={String(pyData?.training_examples || '-')} />
          <StatCard icon={<Brain size={20} className="text-purple-600" />} bg="bg-purple-100" label="CSV India Entries" value={String(pyData?.india_entries || '-')} />
          <StatCard icon={<Target size={20} className="text-amber-600" />} bg="bg-amber-100" label="Labeled Entries (CV)" value={String(pyData?.labeled_entries || '-')} />
        </div>

        {pyData && pyData.models.length > 0 && (
          <>
            <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <GitCompare size={20} className="text-green-600" />
                <h2 className="text-lg font-bold text-gray-900">Python Model Comparison (scikit-learn)</h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-600">Metric</th>
                      {pyData.models.map(m => (
                        <th key={m.name} className="text-center py-3 px-4 font-semibold text-gray-700 bg-gray-50/50">{m.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-700">Category Test Accuracy</td>
                      {pyData.models.map(m => {
                        const best = getBest('cat') === m.name;
                        return (
                          <td key={m.name} className={`text-center py-3 px-4 font-bold ${best ? 'text-green-600 bg-green-50' : 'text-gray-700'}`}>
                            {(m.category_accuracy * 100).toFixed(1)}%
                          </td>
                        );
                      })}
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-700">Subcategory Test Accuracy</td>
                      {pyData.models.map(m => {
                        const best = getBest('sub') === m.name;
                        return (
                          <td key={m.name} className={`text-center py-3 px-4 font-bold ${best ? 'text-green-600 bg-green-50' : 'text-gray-700'}`}>
                            {(m.subcategory_accuracy * 100).toFixed(1)}%
                          </td>
                        );
                      })}
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-700">CV Category (5-fold)</td>
                      {pyData.models.map(m => (
                        <td key={m.name} className="text-center py-3 px-4 font-semibold text-gray-700">
                          {(m.cv_category_mean * 100).toFixed(1)}% &plusmn;{(m.cv_category_std * 100).toFixed(1)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-gray-700">CV Subcategory (5-fold)</td>
                      {pyData.models.map(m => (
                        <td key={m.name} className="text-center py-3 px-4 font-semibold text-gray-700">
                          {(m.cv_subcategory_mean * 100).toFixed(1)}% &plusmn;{(m.cv_subcategory_std * 100).toFixed(1)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pyData.models.map(m => ({
                    name: m.name.replace('Logistic Regression', 'Logistic Reg').replace('K-Nearest Neighbors (k=5)', 'KNN'),
                    'Cat Test %': +(m.category_accuracy * 100).toFixed(1),
                    'Sub Test %': +(m.subcategory_accuracy * 100).toFixed(1),
                    'CV Cat %': +(m.cv_category_mean * 100).toFixed(1),
                    'CV Sub %': +(m.cv_subcategory_mean * 100).toFixed(1),
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="Cat Test %" radius={[4, 4, 0, 0]} fill="#16a34a" />
                    <Bar dataKey="Sub Test %" radius={[4, 4, 0, 0]} fill="#7c3aed" />
                    <Bar dataKey="CV Cat %" radius={[4, 4, 0, 0]} fill="#2563eb" />
                    <Bar dataKey="CV Sub %" radius={[4, 4, 0, 0]} fill="#ca8a04" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={20} className="text-green-600" />
                <h2 className="text-lg font-bold text-gray-900">Real-World Generalization (5-fold CV on labeled CSV data)</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 font-medium mb-1">Category CV Accuracy</p>
                  <p className="text-3xl font-bold text-green-700">{(pyData.real_world_cv_category * 100).toFixed(1)}%</p>
                  <p className="text-xs text-gray-400 mt-1">On {pyData.labeled_entries} labeled real-world CSV entries</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 font-medium mb-1">Subcategory CV Accuracy</p>
                  <p className="text-3xl font-bold text-blue-700">{(pyData.real_world_cv_subcategory * 100).toFixed(1)}%</p>
                  <p className="text-xs text-gray-400 mt-1">On {pyData.labeled_entries} labeled real-world CSV entries</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-green-500" />
                  <span>Best model (category): <strong>{pyData.best_category}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  <span>Best model (subcategory): <strong>{pyData.best_subcategory}</strong></span>
                </div>
              </div>
            </div>
          </>
        )}

        {pyData?.chartBase64 && (
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Model Performance Chart (Python)</h3>
            <Image src={`data:image/png;base64,${pyData.chartBase64}`} alt="Model Performance" width={800} height={400} className="w-full rounded-lg" />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Resources by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Resources by Subcategory</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={subcategoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {subcategoryData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {pyData && pyData.models.length > 0 && (() => {
          const d = pyData;
          return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Python Classification Distribution (CSV)</h3>
              <div className="space-y-2">
                {Object.entries(d.distribution || {}).map(([key, count]) => (
                  <div key={key} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 font-medium">{key}</span>
                    <span className="font-semibold text-gray-900">{count} entries</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Training Data Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Training examples:</span>
                  <span className="font-semibold">{d.training_examples}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Testing examples:</span>
                  <span className="font-semibold">{d.testing_examples}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total CSV entries:</span>
                  <span className="font-semibold">{d.total_csv_entries}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">India entries:</span>
                  <span className="font-semibold">{d.india_entries}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Labeled entries:</span>
                  <span className="font-semibold">{d.labeled_entries}</span>
                </div>
              </div>
            </div>
          </div>
          );
        })()}

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-2">
            <Brain size={18} className="text-yellow-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-800 text-sm">About the Python ML Models (scikit-learn)</h4>
              <p className="text-xs text-yellow-700 mt-1">
                Three classifiers from scikit-learn trained on {pyData?.training_examples || 0} keyword pattern examples (vectorized via TfidfVectorizer):
              </p>
              <ul className="text-xs text-yellow-700 mt-1 list-disc list-inside space-y-0.5">
                <li><strong>Logistic Regression</strong> (C=2.0, max_iter=1000) &mdash; Strong linear model, best category accuracy.</li>
                <li><strong>Naive Bayes</strong> (MultinomialNB, alpha=0.1) &mdash; Probabilistic classifier, good for text, best trade-off.</li>
                <li><strong>K-Nearest Neighbors (k=5)</strong> &mdash; Cosine distance weighted voting. Instance-based, high variance.</li>
              </ul>
              <p className="text-xs text-yellow-700 mt-1">
                Two-level classification: Scheme vs Job (category), then Education, Health, Agriculture, Others (subcategory).
                Cross-validation on {pyData?.labeled_entries || 0} labeled CSV entries shows real-world generalization: {pyData ? `${(pyData.real_world_cv_category * 100).toFixed(1)}% category, ${(pyData.real_world_cv_subcategory * 100).toFixed(1)}% subcategory` : 'N/A'}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, bg, label, value }: { icon: React.ReactNode; bg: string; label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 ${bg} rounded-lg`}>{icon}</div>
        <div>
          <p className="text-xs text-gray-500 font-medium">{label}</p>
          <p className="text-xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}
