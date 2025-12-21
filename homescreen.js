import React, { useState } from 'react';
import { Droplets, Wifi, WifiOff, Cloud, TrendingUp, Settings, BarChart3, Bell, Power, Thermometer, Wind } from 'lucide-react';

export default function IrrigationHomeScreen() {
  const [connectionMode, setConnectionMode] = useState('local');

  const zones = [
    { id: 1, name: 'Zone 1', moisture: 78, temp: 28, humidity: 65, status: 'optimal', valve: false },
    { id: 2, name: 'Zone 2', moisture: 45, temp: 30, humidity: 58, status: 'warning', valve: true },
    { id: 3, name: 'Zone 3', moisture: 22, temp: 32, humidity: 52, status: 'critical', valve: true },
    { id: 4, name: 'Zone 4', moisture: 82, temp: 27, humidity: 68, status: 'optimal', valve: false },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'optimal': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBg = (status) => {
    switch(status) {
      case 'optimal': return 'bg-green-50 border-green-200';
      case 'warning': return 'bg-yellow-50 border-yellow-200';
      case 'critical': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold">SmartFarm Irrigation</h1>
              <p className="text-green-100 text-sm">Intelligent Zonal Control</p>
            </div>
            <div className="flex gap-3">
              <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition">
                <Bell size={20} />
              </button>
              <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition">
                <Settings size={20} />
              </button>
            </div>
          </div>
          
          {/* Connection Status */}
          <div className="flex items-center justify-between bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              {connectionMode === 'local' ? (
                <>
                  <Wifi size={18} className="text-green-200" />
                  <span className="text-sm font-medium">Local Mode - Direct Connect</span>
                </>
              ) : (
                <>
                  <Cloud size={18} className="text-blue-200" />
                  <span className="text-sm font-medium">Cloud Synced</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm bg-white/20 px-3 py-1 rounded-full">
              <Power size={14} />
              <span>Master Pump: ON</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {/* AI Insight Banner */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl p-4 mb-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <TrendingUp size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">AI Insight: Water Savings Today</h3>
              <p className="text-sm text-purple-100">Zone 1 watering skipped: 80% rain predicted via Weather API. Saving 400L of water today.</p>
            </div>
          </div>
        </div>

        {/* Zonal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {zones.map((zone) => (
            <div key={zone.id} className={`border-2 rounded-xl shadow-lg overflow-hidden ${getStatusBg(zone.status)}`}>
              {/* Zone Header */}
              <div className={`${getStatusColor(zone.status)} text-white px-4 py-3 flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                  <Droplets size={20} />
                  <h3 className="font-bold">{zone.name}</h3>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${zone.valve ? 'bg-green-400' : 'bg-gray-400'}`}>
                  Valve: {zone.valve ? 'ON' : 'OFF'}
                </div>
              </div>

              {/* Zone Data */}
              <div className="p-4">
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Droplets size={16} className="text-blue-600" />
                      <span className="text-xs text-gray-600">Moisture</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{zone.moisture}%</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Thermometer size={16} className="text-orange-600" />
                      <span className="text-xs text-gray-600">Temp</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{zone.temp}°C</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Wind size={16} className="text-cyan-600" />
                      <span className="text-xs text-gray-600">Humidity</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{zone.humidity}%</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold text-sm transition">
                    Water Now
                  </button>
                  <button className="px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold text-sm transition">
                    <Settings size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Savings Tracker */}
          <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Droplets size={20} className="text-green-600" />
              </div>
              <h3 className="font-bold text-gray-800">Water Saved Today</h3>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-1">1,240L</p>
            <p className="text-sm text-gray-600">vs. Traditional System</p>
          </div>

          {/* Energy Savings */}
          <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Power size={20} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-800">Energy Saved</h3>
            </div>
            <p className="text-3xl font-bold text-blue-600 mb-1">4.2 kWh</p>
            <p className="text-sm text-gray-600">Cost: ₹32 saved</p>
          </div>

          {/* ML Prediction */}
          <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-purple-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <BarChart3 size={20} className="text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-800">24h Prediction</h3>
            </div>
            <p className="text-3xl font-bold text-purple-600 mb-1">-12%</p>
            <p className="text-sm text-gray-600">Avg. Moisture Drop</p>
          </div>
        </div>

        {/* Crop Settings Quick Access */}
        <div className="mt-4 bg-white rounded-xl shadow-lg p-4 border-2 border-orange-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Settings size={20} className="text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Current Crop Profile</h3>
                <p className="text-sm text-gray-600">Sugarcane - High Water Requirement</p>
              </div>
            </div>
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition">
              Change Crop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}