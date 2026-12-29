(() => {
  if (window.__classroomAssessmentCoursesReady) return;
  window.__classroomAssessmentCoursesReady = true;
  const CATEGORY = 'Seminer / Eğitim';
  const ROWS = [
    ['21-22.12.2026','ÇİFTLİKKÖY','Şehit Muhammed İslam Altuğ Anadolu İmam Hatip Lisesi','İsmail ÖZDOĞAN'],
    ['21-22.12.2026','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','Orhan TAŞTAN'],
    ['21-22.12.2026','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','İsmail GÜRBÜZ'],
    ['23-24.12.2026','ÇİFTLİKKÖY','Şehit Muhammed İslam Altuğ Anadolu İmam Hatip Lisesi','İsmail ÖZDOĞAN'],
    ['24-25.12.2026','ÇINARCIK','Çınarcık Anadolu İmam Hatip Lisesi','Beyhan KÖYMEN'],
    ['24-25.12.2026','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','Levent YANARAY'],
    ['28-29.12.2026','ALTINOVA','Selahattin Aslan Anadolu Lisesi','Levent YANARAY'],
    ['28-29.12.2026','ÇİFTLİKKÖY','Şehit Muhammed İslam Altuğ Anadolu İmam Hatip Lisesi','İsmail GÜRBÜZ'],
    ['28-29.12.2026','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','Orhan TAŞTAN'],
    ['28-29.12.2026','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','İsmail ÖZDOĞAN'],
    ['30-31.12.2026','ÇINARCIK','Çınarcık Anadolu İmam Hatip Lisesi','İsmail ÖZDOĞAN'],
    ['30-31.12.2026','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','Beyhan KÖYMEN'],
    ['04-05.01.2027','ALTINOVA','Selahattin Aslan Anadolu Lisesi','İsmail ÖZDOĞAN'],
    ['04-05.01.2027','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','Orhan TAŞTAN'],
    ['04-05.01.2027','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','İsmail GÜRBÜZ'],
    ['06-07.01.2027','ÇİFTLİKKÖY','Şehit Muhammed İslam Altuğ Anadolu İmam Hatip Lisesi','Beyhan KÖYMEN'],
    ['06-07.01.2027','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','İsmail ÖZDOĞAN'],
    ['07-08.01.2027','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','Levent YANARAY'],
    ['11-12.01.2027','ÇİFTLİKKÖY','Şehit Muhammed İslam Altuğ Anadolu İmam Hatip Lisesi','Orhan TAŞTAN'],
    ['11-12.01.2027','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','İsmail ÖZDOĞAN'],
    ['11-12.01.2027','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','İsmail GÜRBÜZ'],
    ['13-14.01.2027','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','Beyhan KÖYMEN'],
    ['13-14.01.2027','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','İsmail ÖZDOĞAN'],
    ['14-15.01.2027','ÇİFTLİKKÖY','Şehit Muhammed İslam Altuğ Anadolu İmam Hatip Lisesi','Levent YANARAY'],
    ['18-19.01.2027','ALTINOVA','Selahattin Aslan Anadolu Lisesi','İsmail GÜRBÜZ'],
    ['18-19.01.2027','ÇINARCIK','Çınarcık Anadolu İmam Hatip Lisesi','Orhan TAŞTAN'],
    ['20-21.01.2027','MERKEZ','Prof. Dr. Halil İnalcık Anadolu Lisesi','Beyhan KÖYMEN'],
    ['21-22.01.2027','MERKEZ','Zehra Ekşinozlugil Anadolu İmam Hatip Lisesi','Levent YANARAY'],
    ['08-09.02.2027','ARMUTLU','Armutlu Çok Programlı Anadolu Lisesi','Orhan TAŞTAN'],
    ['10-11.02.2027','TERMAL','Termal İmam Hatip Ortaokulu','Beyhan KÖYMEN']
  ];

  function asIso(day, month, year) {
    return year + '-' + month + '-' + day;
  }

  try {
    if (typeof EVENTS === 'undefined' || !Array.isArray(EVENTS)) return;
    if (typeof COLORS !== 'undefined') COLORS[CATEGORY] = COLORS[CATEGORY] || '#0f766e';
    if (typeof LABELS !== 'undefined') LABELS[CATEGORY] = CATEGORY;
    if (typeof selected !== 'undefined') selected.add(CATEGORY);

    for (const [range, district, location, educator] of ROWS) {
      const m = range.match(/^(\d{2})-(\d{2})\.(\d{2})\.(\d{4})$/);
      if (!m) continue;
      const start = asIso(m[1],m[3],m[4]);
      const end = asIso(m[2],m[3],m[4]);
      const detail = 'İlçe: ' + district + ' | Kurs Yeri: ' + location + ' | Eğitici Adı: ' + educator;
      const title = 'Sınıf İçi Ölçme ve Değerlendirme Kursu – ' + district + ' (' + educator + ')';
      const duplicate = EVENTS.some(e =>
        e.category === CATEGORY && e.title === title && e.start === start && e.end === end && e.detail === detail
      );
      if (!duplicate) EVENTS.push({title,category:CATEGORY,start,end,detail});
    }

    if (typeof render === 'function') render();
  } catch (err) {
    console.error('Sınıf içi ölçme değerlendirme kursları yüklenemedi',err);
  }
})();