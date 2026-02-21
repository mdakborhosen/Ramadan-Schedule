import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Settings, X, MapPin, Moon, Sun, Smartphone, Bell, BellRing, Compass } from 'lucide-react';
import { Coordinates, CalculationMethod, PrayerTimes, Madhab, Qibla } from 'adhan';
import { motion, AnimatePresence } from 'framer-motion';

// Data for Noakhali District, Ramadan 2026 (1447 Hijri)
// Source: User provided calendar image + Calculated Prayer Times for Noakhali (Lat: 22.87, Lon: 91.10)
const STATIC_NOAKHALI_DATA = [
  // Rahmat (1-10)
  { ramadan: 1, date: '2026-02-19', banglaDate: '৬ ফাল্গুন', day: 'Thursday', sehriEnd: '5:08 AM', fajrStart: '5:14 AM', dhuhr: '12:13 PM', asr: '4:23 PM', iftar: '5:55 PM', isha: '7:11 PM' },
  { ramadan: 2, date: '2026-02-20', banglaDate: '৭ ফাল্গুন', day: 'Friday', sehriEnd: '5:07 AM', fajrStart: '5:13 AM', dhuhr: '12:13 PM', asr: '4:23 PM', iftar: '5:55 PM', isha: '7:11 PM' },
  { ramadan: 3, date: '2026-02-21', banglaDate: '৮ ফাল্গুন', day: 'Saturday', sehriEnd: '5:07 AM', fajrStart: '5:13 AM', dhuhr: '12:13 PM', asr: '4:23 PM', iftar: '5:56 PM', isha: '7:12 PM', note: 'আবির মারা গেছে ২টা থেকে ২:৩০ টা এর মধ্যে।' },
  { ramadan: 4, date: '2026-02-22', banglaDate: '৯ ফাল্গুন', day: 'Sunday', sehriEnd: '5:06 AM', fajrStart: '5:12 AM', dhuhr: '12:13 PM', asr: '4:24 PM', iftar: '5:57 PM', isha: '7:12 PM' },
  { ramadan: 5, date: '2026-02-23', banglaDate: '১০ ফাল্গুন', day: 'Monday', sehriEnd: '5:05 AM', fajrStart: '5:11 AM', dhuhr: '12:13 PM', asr: '4:24 PM', iftar: '5:57 PM', isha: '7:12 PM' },
  { ramadan: 6, date: '2026-02-24', banglaDate: '১১ ফাল্গুন', day: 'Tuesday', sehriEnd: '5:04 AM', fajrStart: '5:10 AM', dhuhr: '12:13 PM', asr: '4:24 PM', iftar: '5:58 PM', isha: '7:13 PM' },
  { ramadan: 7, date: '2026-02-25', banglaDate: '১২ ফাল্গুন', day: 'Wednesday', sehriEnd: '5:04 AM', fajrStart: '5:10 AM', dhuhr: '12:13 PM', asr: '4:24 PM', iftar: '5:58 PM', isha: '7:13 PM' },
  { ramadan: 8, date: '2026-02-26', banglaDate: '১৩ ফাল্গুন', day: 'Thursday', sehriEnd: '5:03 AM', fajrStart: '5:09 AM', dhuhr: '12:13 PM', asr: '4:25 PM', iftar: '5:58 PM', isha: '7:13 PM' },
  { ramadan: 9, date: '2026-02-27', banglaDate: '১৪ ফাল্গুন', day: 'Friday', sehriEnd: '5:02 AM', fajrStart: '5:08 AM', dhuhr: '12:12 PM', asr: '4:25 PM', iftar: '5:59 PM', isha: '7:14 PM' },
  { ramadan: 10, date: '2026-02-28', banglaDate: '১৫ ফাল্গুন', day: 'Saturday', sehriEnd: '5:02 AM', fajrStart: '5:08 AM', dhuhr: '12:12 PM', asr: '4:25 PM', iftar: '5:59 PM', isha: '7:14 PM' },
  // Maghfirat (11-20)
  { ramadan: 11, date: '2026-03-01', banglaDate: '১৬ ফাল্গুন', day: 'Sunday', sehriEnd: '5:01 AM', fajrStart: '5:07 AM', dhuhr: '12:12 PM', asr: '4:25 PM', iftar: '6:00 PM', isha: '7:14 PM' },
  { ramadan: 12, date: '2026-03-02', banglaDate: '১৭ ফাল্গুন', day: 'Monday', sehriEnd: '5:00 AM', fajrStart: '5:06 AM', dhuhr: '12:12 PM', asr: '4:26 PM', iftar: '6:00 PM', isha: '7:15 PM' },
  { ramadan: 13, date: '2026-03-03', banglaDate: '১৮ ফাল্গুন', day: 'Tuesday', sehriEnd: '4:59 AM', fajrStart: '5:05 AM', dhuhr: '12:12 PM', asr: '4:26 PM', iftar: '6:01 PM', isha: '7:15 PM' },
  { ramadan: 14, date: '2026-03-04', banglaDate: '১৯ ফাল্গুন', day: 'Wednesday', sehriEnd: '4:58 AM', fajrStart: '5:04 AM', dhuhr: '12:11 PM', asr: '4:26 PM', iftar: '6:01 PM', isha: '7:15 PM' },
  { ramadan: 15, date: '2026-03-05', banglaDate: '২০ ফাল্গুন', day: 'Thursday', sehriEnd: '4:58 AM', fajrStart: '5:04 AM', dhuhr: '12:11 PM', asr: '4:26 PM', iftar: '6:02 PM', isha: '7:16 PM' },
  { ramadan: 16, date: '2026-03-06', banglaDate: '২১ ফাল্গুন', day: 'Friday', sehriEnd: '4:57 AM', fajrStart: '5:03 AM', dhuhr: '12:11 PM', asr: '4:26 PM', iftar: '6:02 PM', isha: '7:16 PM' },
  { ramadan: 17, date: '2026-03-07', banglaDate: '২২ ফাল্গুন', day: 'Saturday', sehriEnd: '4:56 AM', fajrStart: '5:02 AM', dhuhr: '12:11 PM', asr: '4:27 PM', iftar: '6:03 PM', isha: '7:16 PM' },
  { ramadan: 18, date: '2026-03-08', banglaDate: '২৩ ফাল্গুন', day: 'Sunday', sehriEnd: '4:55 AM', fajrStart: '5:01 AM', dhuhr: '12:11 PM', asr: '4:27 PM', iftar: '6:03 PM', isha: '7:17 PM' },
  { ramadan: 19, date: '2026-03-09', banglaDate: '২৪ ফাল্গুন', day: 'Monday', sehriEnd: '4:54 AM', fajrStart: '5:00 AM', dhuhr: '12:10 PM', asr: '4:27 PM', iftar: '6:03 PM', isha: '7:17 PM' },
  { ramadan: 20, date: '2026-03-10', banglaDate: '২৫ ফাল্গুন', day: 'Tuesday', sehriEnd: '4:53 AM', fajrStart: '4:59 AM', dhuhr: '12:10 PM', asr: '4:27 PM', iftar: '6:04 PM', isha: '7:17 PM' },
  // Najat (21-30)
  { ramadan: 21, date: '2026-03-11', banglaDate: '২৬ ফাল্গুন', day: 'Wednesday', sehriEnd: '4:52 AM', fajrStart: '4:58 AM', dhuhr: '12:10 PM', asr: '4:27 PM', iftar: '6:04 PM', isha: '7:18 PM' },
  { ramadan: 22, date: '2026-03-12', banglaDate: '২৭ ফাল্গুন', day: 'Thursday', sehriEnd: '4:51 AM', fajrStart: '4:57 AM', dhuhr: '12:10 PM', asr: '4:27 PM', iftar: '6:05 PM', isha: '7:18 PM' },
  { ramadan: 23, date: '2026-03-13', banglaDate: '২৮ ফাল্গুন', day: 'Friday', sehriEnd: '4:50 AM', fajrStart: '4:56 AM', dhuhr: '12:09 PM', asr: '4:27 PM', iftar: '6:05 PM', isha: '7:18 PM' },
  { ramadan: 24, date: '2026-03-14', banglaDate: '২৯ ফাল্গুন', day: 'Saturday', sehriEnd: '4:50 AM', fajrStart: '4:56 AM', dhuhr: '12:09 PM', asr: '4:27 PM', iftar: '6:05 PM', isha: '7:19 PM' },
  { ramadan: 25, date: '2026-03-15', banglaDate: '১ চৈত্র', day: 'Sunday', sehriEnd: '4:49 AM', fajrStart: '4:55 AM', dhuhr: '12:09 PM', asr: '4:27 PM', iftar: '6:06 PM', isha: '7:19 PM' },
  { ramadan: 26, date: '2026-03-16', banglaDate: '২ চৈত্র', day: 'Monday', sehriEnd: '4:48 AM', fajrStart: '4:54 AM', dhuhr: '12:09 PM', asr: '4:28 PM', iftar: '6:06 PM', isha: '7:19 PM' },
  { ramadan: 27, date: '2026-03-17', banglaDate: '৩ চৈত্র', day: 'Tuesday', sehriEnd: '4:47 AM', fajrStart: '4:53 AM', dhuhr: '12:08 PM', asr: '4:28 PM', iftar: '6:07 PM', isha: '7:20 PM' },
  { ramadan: 28, date: '2026-03-18', banglaDate: '৪ চৈত্র', day: 'Wednesday', sehriEnd: '4:46 AM', fajrStart: '4:52 AM', dhuhr: '12:08 PM', asr: '4:28 PM', iftar: '6:07 PM', isha: '7:20 PM' },
  { ramadan: 29, date: '2026-03-19', banglaDate: '৫ চৈত্র', day: 'Thursday', sehriEnd: '4:45 AM', fajrStart: '4:51 AM', dhuhr: '12:08 PM', asr: '4:28 PM', iftar: '6:07 PM', isha: '7:20 PM' },
  { ramadan: 30, date: '2026-03-20', banglaDate: '৬ চৈত্র', day: 'Friday', sehriEnd: '4:44 AM', fajrStart: '4:50 AM', dhuhr: '12:07 PM', asr: '4:28 PM', iftar: '6:08 PM', isha: '7:21 PM' },
];

const App: React.FC = () => {
  const [useStaticData, setUseStaticData] = useState(true);
  const [madhab, setMadhab] = useState<keyof typeof Madhab>('Hanafi');
  const [calcMethod, setCalcMethod] = useState<string>('Karachi');
  const [showSettings, setShowSettings] = useState(false);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [manualLat, setManualLat] = useState<string>('22.87');
  const [manualLng, setManualLng] = useState<string>('91.10');
  const [locationName, setLocationName] = useState<string>('নোয়াখালী');
  const [isLocating, setIsLocating] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'night'>('light');
  const [reminders, setReminders] = useState({
    sehri: false,
    sehriMinutes: 10,
    iftar: false,
    iftarMinutes: 5,
    prayers: false
  });
  const notifiedRef = React.useRef<Set<string>>(new Set());
  const [notificationPermission, setNotificationPermission] = useState(Notification.permission);

  const [currentDate, setCurrentDate] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [countdown, setCountdown] = useState<{ label: string; time: string } | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; remaining: string } | null>(null);
  const [showEidTimes, setShowEidTimes] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark', 'night');
    root.classList.add(theme);
    
    // For Tailwind dark mode, we usually toggle 'dark' class
    if (theme === 'dark' || theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('এই ব্রাউজারে নোটিফিকেশন সমর্থিত নয়।');
      return;
    }
    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
    if (permission === 'granted') {
      sendTestNotification();
    }
  };

  const sendTestNotification = () => {
    if (Notification.permission === 'granted') {
      new Notification('টেস্ট নোটিফিকেশন', { 
        body: 'আপনার নোটিফিকেশন সিস্টেম সঠিকভাবে কাজ করছে।',
        icon: 'https://cdn-icons-png.flaticon.com/512/2370/2370264.png'
      });
    } else {
      alert('দয়া করে প্রথমে নোটিফিকেশন পারমিশন চালু করুন।');
    }
  };

  const handleUseLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation(new Coordinates(latitude, longitude));
          setManualLat(latitude.toString());
          setManualLng(longitude.toString());
          setLocationName('আপনার অবস্থান');
          setUseStaticData(false); // Switch to custom mode
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("অবস্থান নির্ণয় করা সম্ভব হয়নি। দয়া করে লোকেশন পারমিশন চেক করুন।");
          setIsLocating(false);
        }
      );
    } else {
      alert("আপনার ব্রাউজারে জিওলোকেশন সমর্থিত নয়।");
      setIsLocating(false);
    }
  };

  const handleManualLocation = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (!isNaN(lat) && !isNaN(lng)) {
      setUserLocation(new Coordinates(lat, lng));
      setLocationName('ম্যানুয়াল অবস্থান');
      setUseStaticData(false);
      setShowSettings(false);
    } else {
      alert("সঠিক অক্ষাংশ ও দ্রাঘিমাংশ প্রদান করুন।");
    }
  };

  // Generate dynamic data based on settings
  const ramadanData = useMemo(() => {
    if (useStaticData) return STATIC_NOAKHALI_DATA;

    // Use user location if available, otherwise default to Noakhali coordinates
    const coordinates = userLocation || new Coordinates(22.87, 91.10); 
    let params = CalculationMethod.Karachi();
    
    switch (calcMethod) {
      case 'MuslimWorldLeague': params = CalculationMethod.MuslimWorldLeague(); break;
      case 'Egyptian': params = CalculationMethod.Egyptian(); break;
      case 'Makkah': params = CalculationMethod.UmmAlQura(); break;
      case 'Karachi': default: params = CalculationMethod.Karachi(); break;
    }

    params.madhab = madhab === 'Hanafi' ? Madhab.Hanafi : Madhab.Shafi;

    // Helper to format time
    const formatTime = (date: Date) => {
      let hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      return `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    };

    return STATIC_NOAKHALI_DATA.map(day => {
      const date = new Date(day.date);
      const times = new PrayerTimes(coordinates, date, params);
      
      return {
        ...day,
        sehriEnd: formatTime(new Date(times.fajr.getTime() - 10 * 60000)), // 10 mins before Fajr
        fajrStart: formatTime(times.fajr),
        dhuhr: formatTime(times.dhuhr),
        asr: formatTime(times.asr),
        iftar: formatTime(times.maghrib),
        isha: formatTime(times.isha),
      };
    });
  }, [useStaticData, madhab, calcMethod, userLocation]);

  useEffect(() => {
    // Get current date in YYYY-MM-DD format
    const updateDate = () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      
      setCurrentDate(formattedDate);
      
      // Initialize selectedDate on first load
      setSelectedDate(prev => prev || formattedDate);
    };

    updateDate();
    // Update date check every minute in case date changes while app is open
    const dateInterval = setInterval(updateDate, 60000);
    return () => clearInterval(dateInterval);
  }, []);

  // Derived state for displayed data
  const displayedData = ramadanData.find(d => d.date === selectedDate) || null;
  const isViewingToday = selectedDate === currentDate;
  const startDate = ramadanData[0].date;
  const endDate = ramadanData[ramadanData.length - 1].date;

  // Navigation Handlers
  const handlePrevDay = () => {
    const currentIndex = ramadanData.findIndex(d => d.date === selectedDate);
    if (currentIndex > 0) {
      setSelectedDate(ramadanData[currentIndex - 1].date);
    }
  };

  const handleNextDay = () => {
    const currentIndex = ramadanData.findIndex(d => d.date === selectedDate);
    if (currentIndex !== -1 && currentIndex < ramadanData.length - 1) {
      setSelectedDate(ramadanData[currentIndex + 1].date);
    }
  };

  const handleGoToToday = () => {
    setSelectedDate(currentDate);
  };

  // Countdown Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const todayStr = currentDate;
      
      // Find today's index
      const todayIndex = ramadanData.findIndex(d => d.date === todayStr);
      if (todayIndex === -1) {
        setCountdown(null);
        setNextPrayer(null);
        return;
      }

      const today = ramadanData[todayIndex];
      
      // Helper to parse time string "5:08 AM" to Date object
      const getTime = (dateStr: string, timeStr: string) => {
        const d = new Date(dateStr);
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        
        if (modifier === 'PM' && hours < 12) hours += 12;
        if (modifier === 'AM' && hours === 12) hours = 0;
        
        d.setHours(hours, minutes, 0, 0);
        return d;
      };

      // Bengali numerals mapping
      const toBengali = (num: number) => num.toString().padStart(2, '0').replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[parseInt(d)]);

      // --- Main Countdown (Sehri/Iftar) ---
      const sehriTime = getTime(today.date, today.sehriEnd);
      const iftarTime = getTime(today.date, today.iftar);
      
      let targetTime: Date;
      let label: string;

      if (now < sehriTime) {
        targetTime = sehriTime;
        label = "সেহরির শেষ সময়ের বাকি";
      } else if (now < iftarTime) {
        targetTime = iftarTime;
        label = "ইফতারের বাকি";
      } else {
        // After Iftar, target is tomorrow's Sehri
        const nextDay = ramadanData[todayIndex + 1];
        if (nextDay) {
          targetTime = getTime(nextDay.date, nextDay.sehriEnd);
          label = "আগামীকালের সেহরির বাকি";
        } else {
          setCountdown(null); // End of Ramadan
          return;
        }
      }

      const diff = targetTime.getTime() - now.getTime();
      
      if (diff > 0) {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        setCountdown({
          label,
          time: `${toBengali(hours)} : ${toBengali(minutes)} : ${toBengali(seconds)}`
        });
      } else {
        setCountdown(null);
      }

      // --- Next Prayer Logic ---
      const prayers = [
        { name: 'ফজর', time: getTime(today.date, today.fajrStart), displayTime: today.fajrStart },
        { name: 'জোহর', time: getTime(today.date, today.dhuhr), displayTime: today.dhuhr },
        { name: 'আসর', time: getTime(today.date, today.asr), displayTime: today.asr },
        { name: 'মাগরিব', time: getTime(today.date, today.iftar), displayTime: today.iftar },
        { name: 'এশা', time: getTime(today.date, today.isha), displayTime: today.isha },
      ];

      let upcoming = prayers.find(p => p.time > now);
      
      // If no prayer left today, it's Fajr tomorrow
      if (!upcoming) {
        const nextDay = ramadanData[todayIndex + 1];
        if (nextDay) {
            const nextFajrTime = getTime(nextDay.date, nextDay.fajrStart);
            upcoming = { name: 'ফজর (আগামীকাল)', time: nextFajrTime, displayTime: nextDay.fajrStart };
        }
      }

      if (upcoming) {
        const pDiff = upcoming.time.getTime() - now.getTime();
        if (pDiff > 0) {
            const pHours = Math.floor(pDiff / (1000 * 60 * 60));
            const pMinutes = Math.floor((pDiff % (1000 * 60 * 60)) / (1000 * 60));
            const pSeconds = Math.floor((pDiff % (1000 * 60)) / 1000);
            
            setNextPrayer({
                name: upcoming.name,
                time: upcoming.displayTime,
                remaining: `${toBengali(pHours)} ঘণ্টা ${toBengali(pMinutes)} মিনিট ${toBengali(pSeconds)} সেকেন্ড`
            });
        } else {
            setNextPrayer(null);
        }
      } else {
          setNextPrayer(null);
      }

    }, 1000);

    return () => clearInterval(timer);
  }, [currentDate, ramadanData]);

  // Notification Logic
  useEffect(() => {
    if (notificationPermission !== 'granted') return;

    const timer = setInterval(() => {
      const now = new Date();
      const todayStr = currentDate;
      
      // Reset notified set if date changes
      if (notifiedRef.current.has('date') && !notifiedRef.current.has(todayStr)) {
        notifiedRef.current.clear();
      }
      notifiedRef.current.add(todayStr);
      notifiedRef.current.add('date');

      const todayIndex = ramadanData.findIndex(d => d.date === todayStr);
      if (todayIndex === -1) return;

      const today = ramadanData[todayIndex];
      
      const getTime = (dateStr: string, timeStr: string) => {
        const d = new Date(dateStr);
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        if (modifier === 'PM' && hours < 12) hours += 12;
        if (modifier === 'AM' && hours === 12) hours = 0;
        d.setHours(hours, minutes, 0, 0);
        return d;
      };

      const checkAndNotify = (name: string, time: Date, type: 'sehri' | 'iftar' | 'prayers', leadMinutes: number = 0) => {
        const targetTime = new Date(time.getTime() - leadMinutes * 60000);
        const eventId = `${type}-${name}-${targetTime.getHours()}-${targetTime.getMinutes()}`;

        // If we are within the same minute as the target time and haven't notified yet
        if (now.getHours() === targetTime.getHours() && 
            now.getMinutes() === targetTime.getMinutes() && 
            !notifiedRef.current.has(eventId)) {
          
          if (reminders[type]) {
            notifiedRef.current.add(eventId);
            const message = leadMinutes > 0 
              ? `${name} এর ${leadMinutes} মিনিট বাকি` 
              : `${name} এর সময় হয়েছে`;
            
            new Notification(message, {
              body: leadMinutes > 0 ? `প্রস্তুত হোন, ${name} শুরু হতে আর মাত্র ${leadMinutes} মিনিট।` : `এখন ${name} এর সময়।`,
              icon: 'https://cdn-icons-png.flaticon.com/512/2370/2370264.png'
            });
          }
        }
      };

      const sehriTime = getTime(today.date, today.sehriEnd);
      const iftarTime = getTime(today.date, today.iftar);
      const prayers = [
        { name: 'ফজর', time: getTime(today.date, today.fajrStart) },
        { name: 'জোহর', time: getTime(today.date, today.dhuhr) },
        { name: 'আসর', time: getTime(today.date, today.asr) },
        { name: 'মাগরিব', time: getTime(today.date, today.iftar) },
        { name: 'এশা', time: getTime(today.date, today.isha) },
      ];

      checkAndNotify('সেহরি শেষ', sehriTime, 'sehri', reminders.sehriMinutes);
      checkAndNotify('ইফতার', iftarTime, 'iftar', reminders.iftarMinutes);
      
      prayers.forEach(p => {
        if (p.name !== 'মাগরিব') {
          checkAndNotify(p.name, p.time, 'prayers', 0);
        }
      });

    }, 10000); // Check every 10 seconds is enough for minute-level precision

    return () => clearInterval(timer);
  }, [currentDate, ramadanData, reminders, notificationPermission]);

  // Helper to format date for display (e.g., "19 Feb")
  const formatDateDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };

  const qiblaDirection = useMemo(() => {
    const coordinates = userLocation || new Coordinates(22.87, 91.10);
    return Math.round(Qibla(coordinates));
  }, [userLocation]);

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('night');
    else setTheme('light');
  };

  return (
    <div className="min-h-screen bg-[#f4fbf4] dark:bg-slate-900 night:bg-black font-sans p-4 md:p-8 flex flex-col items-center relative transition-colors duration-300">
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center relative w-full max-w-lg"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-[#2e7d32] dark:text-green-400 mb-2">রমজান ক্যালেন্ডার ২০২৬ (১৪৪৭ হিজরি)</h1>
        <div className="inline-block bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-4 py-1 rounded-full text-xs font-medium border border-green-200 dark:border-green-800">
          {useStaticData ? 'নোয়াখালী জেলার জন্য (ফিক্সড)' : `${locationName} (কাস্টম)`}
        </div>
        
        <div className="absolute left-0 top-0 flex gap-1">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 text-gray-500 hover:text-green-700 dark:text-gray-400 dark:hover:text-green-400 transition-colors"
            title="থিম পরিবর্তন করুন"
          >
            {theme === 'light' ? <Sun size={20} /> : theme === 'dark' ? <Moon size={20} /> : <Smartphone size={20} />}
          </motion.button>
        </div>

        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowSettings(true)}
          className="absolute right-0 top-0 p-2 text-gray-500 hover:text-green-700 dark:text-gray-400 dark:hover:text-green-400 transition-colors"
          title="সেটিংস"
        >
          <Settings size={20} />
        </motion.button>
      </motion.header>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white dark:bg-slate-800 night:bg-neutral-900 rounded-2xl shadow-xl w-full max-w-sm overflow-hidden border border-gray-100 dark:border-slate-700"
            >
            <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
              <h3 className="font-bold text-gray-800 dark:text-white">সেটিংস</h3>
              <button onClick={() => setShowSettings(false)} className="text-gray-500 hover:text-red-500 dark:text-gray-400">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              {/* Notifications */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">নোটিফিকেশন</span>
                  {notificationPermission !== 'granted' && (
                    <button 
                      onClick={requestNotificationPermission}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
                    >
                      চালু করুন
                    </button>
                  )}
                </div>
                <div className="space-y-3 bg-gray-50 dark:bg-slate-700/50 p-3 rounded-lg">
                  <div className="space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-700 dark:text-gray-300">সেহরি রিমাইন্ডার</span>
                        <span className="text-[10px] text-gray-500">{reminders.sehriMinutes} মিনিট আগে</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input 
                          type="range" min="0" max="30" step="5"
                          value={reminders.sehriMinutes}
                          onChange={(e) => setReminders({...reminders, sehriMinutes: parseInt(e.target.value)})}
                          className="w-16 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <div 
                          className={`relative w-9 h-5 rounded-full transition-colors ${reminders.sehri ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                          onClick={() => setReminders({...reminders, sehri: !reminders.sehri})}
                        >
                          <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${reminders.sehri ? 'translate-x-4' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-700 dark:text-gray-300">ইফতার রিমাইন্ডার</span>
                        <span className="text-[10px] text-gray-500">{reminders.iftarMinutes} মিনিট আগে</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input 
                          type="range" min="0" max="15" step="1"
                          value={reminders.iftarMinutes}
                          onChange={(e) => setReminders({...reminders, iftarMinutes: parseInt(e.target.value)})}
                          className="w-16 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <div 
                          className={`relative w-9 h-5 rounded-full transition-colors ${reminders.iftar ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                          onClick={() => setReminders({...reminders, iftar: !reminders.iftar})}
                        >
                          <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${reminders.iftar ? 'translate-x-4' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-gray-700 dark:text-gray-300">ওয়াক্তের নামাজ</span>
                      <div 
                        className={`relative w-9 h-5 rounded-full transition-colors ${reminders.prayers ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                        onClick={() => setReminders({...reminders, prayers: !reminders.prayers})}
                      >
                        <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${reminders.prayers ? 'translate-x-4' : 'translate-x-0'}`} />
                      </div>
                    </label>
                  </div>
                  
                  <button 
                    onClick={sendTestNotification}
                    className="w-full mt-2 py-1.5 border border-dashed border-gray-300 dark:border-gray-600 rounded text-[10px] text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    টেস্ট নোটিফিকেশন পাঠান
                  </button>
                </div>
              </div>

              {/* Theme Selector */}
              <div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">থিম</span>
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                  <button 
                    onClick={() => setTheme('light')}
                    className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-xs font-medium transition-all ${theme === 'light' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
                  >
                    <Sun size={14} /> লাইট
                  </button>
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-xs font-medium transition-all ${theme === 'dark' ? 'bg-slate-700 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
                  >
                    <Moon size={14} /> ডার্ক
                  </button>
                  <button 
                    onClick={() => setTheme('night')}
                    className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-xs font-medium transition-all ${theme === 'night' ? 'bg-black text-white shadow-sm border border-gray-800' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
                  >
                    <Smartphone size={14} /> নাইট
                  </button>
                </div>
              </div>

              {/* Data Source Toggle */}
              <div>
                <label className="flex items-center justify-between cursor-pointer mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">ক্যালেন্ডার মোড</span>
                  <div 
                    className={`relative w-11 h-6 rounded-full transition-colors ${useStaticData ? 'bg-green-600' : 'bg-blue-600'}`}
                    onClick={() => setUseStaticData(!useStaticData)}
                  >
                    <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${useStaticData ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                </label>
                <p className="text-xs text-gray-500 mb-3">
                  {useStaticData ? 'প্রিন্টেড ক্যালেন্ডার অনুযায়ী (ফিক্সড)' : 'অ্যালগরিদম অনুযায়ী (কাস্টম)'}
                </p>

                {/* Location Button */}
                <div className="space-y-3">
                  <button 
                    onClick={handleUseLocation}
                    disabled={isLocating}
                    className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    {isLocating ? (
                      <span className="animate-pulse">অবস্থান নির্ণয় করা হচ্ছে...</span>
                    ) : (
                      <>
                        <MapPin size={16} />
                        আমার বর্তমান অবস্থান ব্যবহার করুন
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1">অক্ষাংশ (Latitude)</label>
                      <input 
                        type="text" 
                        value={manualLat}
                        onChange={(e) => setManualLat(e.target.value)}
                        placeholder="22.87"
                        className="w-full p-2 border rounded-lg text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1">দ্রাঘিমাংশ (Longitude)</label>
                      <input 
                        type="text" 
                        value={manualLng}
                        onChange={(e) => setManualLng(e.target.value)}
                        placeholder="91.10"
                        className="w-full p-2 border rounded-lg text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={handleManualLocation}
                    className="w-full bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-200 border border-gray-200 dark:border-slate-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    ম্যানুয়ালি সেট করুন
                  </button>
                </div>
              </div>

              {!useStaticData && (
                <>
                  {/* Madhab Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">মাজহাব (আসর)</label>
                    <select 
                      value={madhab} 
                      onChange={(e) => setMadhab(e.target.value as any)}
                      className="w-full p-2 border rounded-lg text-sm"
                    >
                      <option value="Hanafi">হানাফী (দেরিতে আসর)</option>
                      <option value="Shafi">শাফেয়ী/অন্যান্য (জলদি আসর)</option>
                    </select>
                  </div>

                  {/* Calculation Method */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">গণনা পদ্ধতি</label>
                    <select 
                      value={calcMethod} 
                      onChange={(e) => setCalcMethod(e.target.value)}
                      className="w-full p-2 border rounded-lg text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    >
                      <option value="Karachi">University of Islamic Sciences, Karachi (Bangladesh Standard)</option>
                      <option value="Makkah">Umm al-Qura University, Makkah</option>
                      <option value="MuslimWorldLeague">Muslim World League</option>
                      <option value="Egyptian">Egyptian General Authority of Survey</option>
                    </select>
                  </div>
                </>
              )}
            </div>
            <div className="p-4 bg-gray-50 dark:bg-slate-700/50 text-center border-t dark:border-slate-700">
              <button 
                onClick={() => setShowSettings(false)}
                className="bg-green-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-green-700 shadow-sm"
              >
                ঠিক আছে
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Today's Highlight */}
      <AnimatePresence mode="wait">
        {displayedData ? (
          <motion.div 
            key={selectedDate}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-4xl mb-12"
          >
            <div className="bg-white dark:bg-slate-800 night:bg-neutral-900 rounded-3xl shadow-lg overflow-hidden border border-green-100 dark:border-slate-700 relative transition-colors duration-300">
            
            {/* Navigation Header */}
            <div className="bg-[#2e7d32] dark:bg-green-800 text-white p-4 relative">
              <div className="flex items-center justify-between">
                <motion.button 
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePrevDay}
                  disabled={ramadanData.findIndex(d => d.date === selectedDate) === 0}
                  className="p-2 rounded-full hover:bg-white/20 disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft size={24} />
                </motion.button>
                
                <div className="text-center">
                  <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                    {isViewingToday ? 'আজকের সময়সূচি' : 'নির্বাচিত তারিখ'}
                    {!isViewingToday && (
                      <motion.button 
                        whileHover={{ rotate: -180 }}
                        onClick={handleGoToToday}
                        className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                        title="আজকের তারিখে ফিরে যান"
                      >
                        <RotateCcw size={14} />
                      </motion.button>
                    )}
                  </h2>
                  <p className="opacity-90 text-sm">
                    {formatDateDisplay(displayedData.date)} ({displayedData.banglaDate}) | {displayedData.day} | রমজান: {displayedData.ramadan}
                  </p>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNextDay}
                  disabled={ramadanData.findIndex(d => d.date === selectedDate) === ramadanData.length - 1}
                  className="p-2 rounded-full hover:bg-white/20 disabled:opacity-30 transition-colors"
                >
                  <ChevronRight size={24} />
                </motion.button>
              </div>
            </div>
            
            {/* Countdown Banner - Only show if viewing today */}
            {isViewingToday && countdown && (
              <div className="bg-green-50 dark:bg-green-900/20 border-b border-green-100 dark:border-green-800/30 p-3 text-center animate-pulse">
                <p className="text-green-800 dark:text-green-300 text-sm font-medium mb-1">{countdown.label}</p>
                <p className="text-2xl font-bold text-[#2e7d32] dark:text-green-400 font-mono">{countdown.time}</p>
                <p className="text-[10px] text-green-600 dark:text-green-400/70 mt-1">ঘণ্টা : মিনিট : সেকেন্ড</p>
              </div>
            )}
            
            {/* Main Sehri/Iftar Display */}
            <div className="p-4 flex flex-row justify-around items-center gap-4 border-b border-gray-100 dark:border-slate-700">
              <div className="text-center">
                <p className="text-gray-500 dark:text-gray-400 text-[10px] font-medium uppercase tracking-wider mb-1">সেহরির শেষ</p>
                <p className="text-2xl md:text-3xl font-bold text-[#d32f2f] dark:text-red-400">{displayedData.sehriEnd}</p>
              </div>
              <div className="w-px h-10 bg-gray-200 dark:bg-slate-700"></div>
              <div className="text-center">
                <p className="text-gray-500 dark:text-gray-400 text-[10px] font-medium uppercase tracking-wider mb-1">ইফতার</p>
                <p className="text-2xl md:text-3xl font-bold text-[#2e7d32] dark:text-green-400">{displayedData.iftar}</p>
              </div>
            </div>

            {/* Next Prayer Info - Only show if viewing today */}
            {isViewingToday && nextPrayer && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-800/30 p-2 text-center">
                    <p className="text-blue-800 dark:text-blue-300 text-xs">
                        পরবর্তী: <span className="font-bold">{nextPrayer.name}</span> ({nextPrayer.time}) | বাকি: {nextPrayer.remaining}
                    </p>
                </div>
            )}

            {/* Special Note Display */}
            {displayedData.note && (
                <div className="bg-red-50 dark:bg-red-900/20 border-b border-red-100 dark:border-red-800/30 p-3 text-center animate-pulse">
                    <p className="text-red-800 dark:text-red-300 text-sm font-medium">
                        ⚠️ বিশেষ দ্রষ্টব্য: {displayedData.note}
                    </p>
                </div>
            )}

            {/* Other Prayers Grid */}
             <div className="bg-gray-50 dark:bg-slate-700/30 p-3">
                <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: 'ফজর', time: displayedData.fajrStart },
                      { label: 'যোহর', time: displayedData.dhuhr },
                      { label: 'আসর', time: displayedData.asr },
                      { label: 'মাগরিব', time: displayedData.iftar },
                      { label: 'এশা', time: displayedData.isha },
                      { label: 'কিবলা', time: `${qiblaDirection}°`, isQibla: true },
                    ].map((p, i) => (
                      <motion.div 
                        key={p.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className={`p-2 rounded-lg shadow-sm border ${p.isQibla ? 'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800/30' : 'bg-white dark:bg-slate-700 border-gray-100 dark:border-slate-600'}`}
                      >
                          <p className={`text-[10px] ${p.isQibla ? 'text-green-600 dark:text-green-400 flex items-center justify-center gap-1' : 'text-gray-500 dark:text-gray-400'}`}>
                            {p.isQibla && <Compass size={10} />}
                            {p.label}
                          </p>
                          <p className={`text-sm font-semibold ${p.isQibla ? 'text-green-800 dark:text-green-300' : 'text-gray-800 dark:text-gray-200'}`}>{p.time}</p>
                      </motion.div>
                    ))}
                </div>
            </div>
          </div>
          </motion.div>
        ) : (
          <motion.div 
            key="empty-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl mb-12 bg-white dark:bg-slate-800 night:bg-neutral-900 p-8 rounded-2xl shadow-md text-center border border-green-100 dark:border-slate-700"
          >
          {selectedDate > endDate ? (
             <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800 shadow-lg relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400"></div>
               <div className="text-6xl mb-4 animate-bounce">🌙</div>
               <h2 className="text-3xl md:text-4xl font-bold text-[#1b5e20] dark:text-green-400 mb-2 font-serif">ঈদ মোবারক!</h2>
               <p className="text-emerald-800 dark:text-emerald-200 mb-6 font-medium">পবিত্র ঈদুল ফিতরের শুভেচ্ছা। আল্লাহ আমাদের রোজা ও ইবাদত কবুল করুন।</p>
               
               <div className="flex flex-col gap-3 justify-center items-center">
                  <button 
                    onClick={() => setShowEidTimes(!showEidTimes)}
                    className="px-6 py-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-all font-bold shadow-md flex items-center gap-2"
                  >
                    <span>🕌</span> ঈদের নামাজের সময়সূচি দেখুন
                  </button>
                  
                  {showEidTimes && (
                    <div className="mt-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-xl border border-emerald-100 dark:border-emerald-800 w-full max-w-xs animate-in fade-in slide-in-from-top-4 duration-300">
                      <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2 border-b border-emerald-100 dark:border-emerald-800 pb-1">সম্ভাব্য সময়সূচি</h4>
                      <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2 text-left">
                        <li className="flex justify-between"><span>১ম জামাত:</span> <span className="font-bold">সকাল ৭:০০</span></li>
                        <li className="flex justify-between"><span>২য় জামাত:</span> <span className="font-bold">সকাল ৮:০০</span></li>
                        <li className="flex justify-between"><span>৩য় জামাত:</span> <span className="font-bold">সকাল ৯:০০</span></li>
                      </ul>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-3 italic text-center">* অনুগ্রহ করে স্থানীয় মসজিদের সময়সূচি অনুসরণ করুন</p>
                    </div>
                  )}

                  <button 
                      onClick={() => setSelectedDate(endDate)}
                      className="mt-4 text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 text-sm underline underline-offset-4"
                  >
                      শেষ রোজার সময়সূচি দেখুন
                  </button>
               </div>
             </div>
          ) : selectedDate < startDate ? (
             <>
               <div className="text-4xl mb-3">🕌</div>
               <h2 className="text-2xl font-bold text-[#2e7d32] dark:text-green-400 mb-2">রমজান মাস এখনো শুরু হয়নি</h2>
               <p className="text-gray-600 dark:text-gray-400 mb-6">প্রথম রোজা: {formatDateDisplay(startDate)}</p>
               <button 
                  onClick={() => setSelectedDate(startDate)}
                  className="px-5 py-2.5 bg-[#2e7d32] text-white rounded-xl hover:bg-[#1b5e20] transition-colors font-medium shadow-sm"
               >
                  প্রথম রোজার সময়সূচি দেখুন
               </button>
             </>
          ) : (
             <>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">নির্বাচিত তারিখ ({selectedDate}) রমজান ক্যালেন্ডারের অন্তর্ভুক্ত নয়।</p>
                <button 
                    onClick={handleGoToToday}
                    className="px-4 py-2 bg-[#2e7d32] text-white rounded-lg hover:bg-[#1b5e20] transition-colors flex items-center gap-2 mx-auto"
                >
                    <RotateCcw size={16} />
                    আজকের তারিখে ফিরে যান
                </button>
             </>
          )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Calendar Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-5xl bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left whitespace-nowrap">
            <thead className="text-[10px] text-gray-700 uppercase bg-gray-100 border-b">
              <tr>
                <th className="px-3 py-2 text-center">রমজান</th>
                <th className="px-3 py-2">তারিখ</th>
                <th className="px-3 py-2">বাংলা তারিখ</th>
                <th className="px-3 py-2">বার</th>
                <th className="px-3 py-2 text-center text-red-600">সেহরির শেষ</th>
                <th className="px-3 py-2 text-center">ফজর</th>
                <th className="px-3 py-2 text-center">যোহর</th>
                <th className="px-3 py-2 text-center">আসর</th>
                <th className="px-3 py-2 text-center text-green-700">মাগরিব/ইফতার</th>
                <th className="px-3 py-2 text-center">এশা</th>
              </tr>
            </thead>
            <tbody>
              {ramadanData.map((day, index) => {
                const isToday = day.date === currentDate;
                const isSelected = day.date === selectedDate;
                const isRahmat = index < 10;
                const isMaghfirat = index >= 10 && index < 20;
                // const isNajat = index >= 20; // Implicit

                return (
                  <React.Fragment key={day.ramadan}>
                    {/* Section Headers */}
                    {index === 0 && (
                      <tr className="bg-green-50">
                        <td colSpan={10} className="px-3 py-2 text-center font-bold text-green-800 border-b border-green-100">
                          রহমতের ১০ দিন
                        </td>
                      </tr>
                    )}
                    {index === 10 && (
                      <tr className="bg-green-50">
                        <td colSpan={10} className="px-3 py-2 text-center font-bold text-green-800 border-b border-green-100 border-t">
                          মাগফিরাতের ১০ দিন
                        </td>
                      </tr>
                    )}
                    {index === 20 && (
                      <tr className="bg-green-50">
                        <td colSpan={10} className="px-3 py-2 text-center font-bold text-green-800 border-b border-green-100 border-t">
                          নাজাতের ১০ দিন
                        </td>
                      </tr>
                    )}

                    <tr 
                      onClick={() => setSelectedDate(day.date)}
                      className={`border-b transition-colors cursor-pointer 
                        ${isSelected 
                          ? 'bg-green-100 ring-1 ring-green-300' 
                          : isToday 
                            ? 'bg-green-50 border-l-4 border-l-green-500' 
                            : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                        }
                      `}
                    >
                      <td className="px-3 py-2 text-center font-medium">{day.ramadan}</td>
                      <td className="px-3 py-2">
                        {formatDateDisplay(day.date)}
                        {isToday && (
                          <span className="ml-2 inline-block bg-green-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                            আজ
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-gray-600">{day.banglaDate}</td>
                      <td className="px-3 py-2 text-gray-500">{day.day}</td>
                      <td className="px-3 py-2 text-center font-semibold text-red-600">{day.sehriEnd}</td>
                      <td className="px-3 py-2 text-center text-gray-600">{day.fajrStart}</td>
                      <td className="px-3 py-2 text-center text-gray-600">{day.dhuhr}</td>
                      <td className="px-3 py-2 text-center text-gray-600">{day.asr}</td>
                      <td className="px-3 py-2 text-center font-bold text-green-700">{day.iftar}</td>
                      <td className="px-3 py-2 text-center text-gray-600">{day.isha}</td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Dua Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-center text-gray-800 mb-2">রোজার নিয়ত</h3>
            <p className="text-center text-sm text-gray-600 italic">
              "নাওয়াইতু আন আছুমা গাদাম মিন শাহরি রমাদ্বানাল মুবারাকি ফারদ্বাল্লাকা ইয়া আল্লাহু ফাতাক্বাব্বাল মিন্নি ইন্নাকা আনতাস সামিউল আলিম।"
            </p>
            <p className="text-center text-xs text-gray-500 mt-2">
              অর্থ: হে আল্লাহ! আমি আগামীকাল পবিত্র রমজানের তোমার পক্ষ থেকে ফরজ করা রোজা রাখার নিয়ত করলাম, অতএব তুমি আমার পক্ষ থেকে তা কবুল কর, নিশ্চয়ই তুমি সর্বশ্রোতা ও সর্বজ্ঞ।
            </p>
         </div>
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-center text-gray-800 mb-2">ইফতারের দোয়া</h3>
            <p className="text-center text-sm text-gray-600 italic">
              "আল্লাহুম্মা লাকা ছুমতু ওয়া আলা রিযক্বিকা আফতারতু বিরাহমাতিকা ইয়া আরহামার রাহিমিন।"
            </p>
            <p className="text-center text-xs text-gray-500 mt-2">
              অর্থ: হে আল্লাহ! আমি তোমারই সন্তুষ্টির জন্য রোজা রেখেছি এবং তোমারই দেওয়া রিযিক দ্বারা ইফতার করছি।
            </p>
         </div>
      </div>

      <footer className="mt-12 mb-6 text-center text-xs text-gray-400">
        <p>তথ্যসূত্র: নোয়াখালী জেলার সাহরী ও ইফতারের সময়সূচি ২০২৬</p>
      </footer>
    </div>
  );
};

export default App;

