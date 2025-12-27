import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Droplets, Wifi, Cloud, TrendingUp, Settings, BarChart3, Bell, Power, Thermometer, Wind, CloudRain } from 'lucide-react-native';

export default function IrrigationHomeScreen() {
  const [connectionMode, setConnectionMode] = useState('notlocal');

  const zones = [
    { id: 1, name: 'Zone 1', crop: 'Sugarcane', idealMatch: 78, status: 'optimal', valve: false },
    { id: 2, name: 'Zone 2', crop: 'Wheat', idealMatch: 45, status: 'warning', valve: true },
    { id: 3, name: 'Zone 3', crop: 'Cotton', idealMatch: 22, status: 'critical', valve: true },
    { id: 4, name: 'Zone 4', crop: 'Rice', idealMatch: 82, status: 'optimal', valve: false },
  ];

  const environmentalData = {
    moisture: 65,
    temperature: 29,
    humidity: 62,
    rainPrediction: 80
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'optimal': return '#22c55e';
      case 'warning': return '#eab308';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusBg = (status) => {
    switch(status) {
      case 'optimal': return '#f0fdf4';
      case 'warning': return '#fefce8';
      case 'critical': return '#fef2f2';
      default: return '#f9fafb';
    }
  };

  const ZoneCard = ({ zone }) => (
    <View style={[styles.zoneCard, { backgroundColor: getStatusBg(zone.status) }]}>
      <View style={[styles.zoneHeader, { backgroundColor: getStatusColor(zone.status) }]}>
        <View style={styles.zoneHeaderLeft}>
          <Droplets size={20} color="#fff" />
          <Text style={styles.zoneName}>{zone.name} - {zone.crop}</Text>
        </View>
        <View style={[styles.valveBadge, { backgroundColor: zone.valve ? '#4ade80' : '#9ca3af' }]}>
          <Text style={styles.valveText}>Valve: {zone.valve ? 'ON' : 'OFF'}</Text>
        </View>
      </View>

      <View style={styles.zoneContent}>
        <View style={styles.idealMatchContainer}>
          <Text style={styles.idealMatchLabel}>Compared to Ideal Soil Conditions:</Text>
          <Text style={styles.idealMatchValue}>{zone.idealMatch}%</Text>
          <Text style={styles.idealMatchLabel}>Soil Moisture lower than ideal</Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.waterButton}>
            <Text style={styles.waterButtonText}>Water Now</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={16} color="#374151" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Kisan App</Text>
            <Text style={styles.headerSubtitle}>Intelligent Zonal Control</Text>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.headerButton}>
              <Bell size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <Settings size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.connectionBar}>
          <View style={styles.connectionLeft}>
            {connectionMode === 'local' ? (
              <>
                <Wifi size={18} color="#86efac" />
                <Text style={styles.connectionText}>Local Mode - Direct Connect</Text>
              </>
            ) : (
              <>
                <Cloud size={18} color="#93c5fd" />
                <Text style={styles.connectionText}>Cloud Synced</Text>
              </>
            )}
          </View>
          <View style={styles.pumpBadge}>
            <Power size={14} color="#fff" />
            <Text style={styles.pumpText}>Master Pump: ON</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* AI Insight Banner */}
        <View style={styles.aiBanner}>
          <View style={styles.aiIcon}>
            <TrendingUp size={24} color="#fff" />
          </View>
          <View style={styles.aiContent}>
            <Text style={styles.aiTitle}>AI Insight: Water Savings Today</Text>
            <Text style={styles.aiText}>
              Zone 2, 3, 4 watering skipped: 80% rain predicted via Weather API. Saving 400L of water today.
            </Text>
          </View>
        </View>

        {/* Environmental Factors Card */}
        <View style={styles.environmentalCard}>
          <Text style={styles.environmentalTitle}>Environmental Factors</Text>
          <View style={styles.environmentalGrid}>
            <View style={styles.environmentalItem}>
              <View style={styles.environmentalIconContainer}>
                <Droplets size={20} color="#2563eb" />
              </View>
              <Text style={styles.environmentalLabel}>Moisture</Text>
              <Text style={styles.environmentalValue}>{environmentalData.moisture}%</Text>
            </View>
            
            <View style={styles.environmentalItem}>
              <View style={styles.environmentalIconContainer}>
                <Thermometer size={20} color="#ea580c" />
              </View>
              <Text style={styles.environmentalLabel}>Temperature</Text>
              <Text style={styles.environmentalValue}>{environmentalData.temperature}°C</Text>
            </View>
            
            <View style={styles.environmentalItem}>
              <View style={styles.environmentalIconContainer}>
                <Wind size={20} color="#0891b2" />
              </View>
              <Text style={styles.environmentalLabel}>Humidity</Text>
              <Text style={styles.environmentalValue}>{environmentalData.humidity}%</Text>
            </View>
            
            <View style={styles.environmentalItem}>
              <View style={styles.environmentalIconContainer}>
                <CloudRain size={20} color="#8b5cf6" />
              </View>
              <Text style={styles.environmentalLabel}>Rain Prediction</Text>
              <Text style={styles.environmentalValue}>{environmentalData.rainPrediction}%</Text>
            </View>
          </View>
        </View>

        {/* Zone Cards */}
        <View style={styles.zonesContainer}>
          {zones.map((zone) => (
            <ZoneCard key={zone.id} zone={zone} />
          ))}
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Droplets size={20} color="#16a34a" />
            </View>
            <Text style={styles.statTitle}>Water Saved Today</Text>
            <Text style={styles.statValue}>1,240L</Text>
            <Text style={styles.statSubtext}>vs. Traditional System</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#dbeafe' }]}>
              <Power size={20} color="#2563eb" />
            </View>
            <Text style={styles.statTitle}>Energy Saved</Text>
            <Text style={[styles.statValue, { color: '#2563eb' }]}>4.2 kWh</Text>
            <Text style={styles.statSubtext}>Cost: ₹32 saved</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#f3e8ff' }]}>
              <BarChart3 size={20} color="#9333ea" />
            </View>
            <Text style={styles.statTitle}>24h Prediction</Text>
            <Text style={[styles.statValue, { color: '#9333ea' }]}>-12%</Text>
            <Text style={styles.statSubtext}>Avg. Moisture Drop</Text>
          </View>
        </View>

        {/* Crop Settings */}
        <View style={styles.cropCard}>
          <View style={styles.cropLeft}>
            <View style={[styles.statIconContainer, { backgroundColor: '#fed7aa' }]}>
              <Settings size={20} color="#ea580c" />
            </View>
            <View style={styles.cropInfo}>
              <Text style={styles.cropTitle}>Crop Study</Text>
              <Text style={styles.cropSubtext}>Selected: Sugarcane</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.cropButton}>
            <Text style={styles.cropButtonText}>Change Crop</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  header: {
    backgroundColor: '#16a34a',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#bbf7d0',
    marginTop: 2,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 8,
  },
  connectionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
  },
  connectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  connectionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  pumpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  pumpText: {
    color: '#fff',
    fontSize: 12,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  aiBanner: {
    backgroundColor: '#9333ea',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  aiIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  aiContent: {
    flex: 1,
  },
  aiTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  aiText: {
    color: '#e9d5ff',
    fontSize: 12,
  },
  environmentalCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#e0e7ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  environmentalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  environmentalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  environmentalItem: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
  },
  environmentalIconContainer: {
    marginBottom: 8,
  },
  environmentalLabel: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 4,
  },
  environmentalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  zonesContainer: {
    gap: 16,
    marginBottom: 16,
  },
  zoneCard: {
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  zoneHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  zoneHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  zoneName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    flexShrink: 1,
  },
  valveBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  valveText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  zoneContent: {
    padding: 16,
  },
  idealMatchContainer: {
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 12,
  },
  idealMatchLabel: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  idealMatchValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  waterButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  waterButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  settingsButton: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center',
  },
  statsContainer: {
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#dcfce7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIconContainer: {
    backgroundColor: '#dcfce7',
    padding: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#16a34a',
    marginBottom: 2,
  },
  statSubtext: {
    fontSize: 12,
    color: '#6b7280',
  },
  cropCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#fed7aa',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cropLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  cropInfo: {
    flex: 1,
  },
  cropTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 2,
  },
  cropSubtext: {
    fontSize: 12,
    color: '#6b7280',
  },
  cropButton: {
    backgroundColor: '#ea580c',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  cropButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});