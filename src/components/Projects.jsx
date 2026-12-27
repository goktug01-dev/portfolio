import catiShot from '../assets/cati.webp'
import hutbeShot from '../assets/hutbe.webp'
import robustShot from '../assets/robustvision.webp'
import ulgenShot from '../assets/ulgen.webp'
import { useLang } from '../lang'

const projects = [
  {
    title: { en: 'ÜLGEN', tr: 'ÜLGEN' },
    text: {
      en: 'An artificial captain that takes a tanker through the Istanbul Strait, built with our İKÇÜ IEEE CS team for the EGETHON 2026 hackathon. A model trained on 371 real passages suggests the course and speed; a safety shield simulates the next 6 minutes and steps in if the ship gets too close to land or another vessel.',
      tr: "Tankeri İstanbul Boğazı'ndan geçiren yapay kaptan. EGETHON 2026 hackathonu için İKÇÜ IEEE CS ekibimizle yaptık. 371 gerçek geçişle eğitilen model rota ve hız öneriyor; güvenlik kalkanı sonraki 6 dakikayı simüle edip gemi karaya ya da başka bir gemiye fazla yaklaşırsa devreye giriyor.",
    },
    stack: 'Python, scikit-learn, WebGL',
    wide: true,
    image: ulgenShot,
    imageAlt: { en: 'ÜLGEN 3D bridge view approaching a Bosphorus bridge', tr: 'ÜLGEN 3D köprüüstü görünümü, Boğaz köprüsüne yaklaşırken' },
  },
  {
    title: { en: 'RobustVision', tr: 'RobustVision' },
    text: {
      en: 'A test bench for the lane detectors of a robotaxi. It runs a detector on 300 labelled road images under 7 conditions such as fog, darkness, glare and vibration, each at 11 levels, then reports how accurate and fast it is and how it fails.',
      tr: 'Robotaksinin şerit bulucuları için test tezgahı. Şerit bulucuyu 300 etiketli yol görüntüsünde sis, karanlık, güneş parlaması ve titreşim gibi 7 koşulda, 11 şiddette deniyor; ne kadar doğru ve hızlı olduğunu, nasıl çöktüğünü raporluyor.',
    },
    stack: 'Python, OpenCV',
    image: robustShot,
    imageAlt: { en: 'RobustVision charts of lane detection score by condition', tr: 'RobustVision: koşullara göre şerit tespit skoru grafikleri' },
  },
  {
    title: { en: 'Çatı', tr: 'Çatı' },
    text: {
      en: 'A web app that keeps a competition team under one roof: deadlines, tasks, report sections, budget and meetings in one panel. Its team memory passes what older members learned on to the next season. It works offline and syncs when the connection is back.',
      tr: 'Yarışma takımlarını tek çatı altında toplayan web uygulaması: teslim tarihleri, görevler, rapor bölümleri, bütçe ve toplantılar tek panelde. Takım hafızası, eski üyelerin öğrendiklerini sonraki sezona aktarıyor. İnternetsiz de çalışıyor, bağlantı gelince eşitleniyor.',
    },
    stack: 'TypeScript, Next.js, Supabase',
    image: catiShot,
    imageAlt: { en: 'Çatı competition calendar with upcoming deadlines', tr: 'Çatı yarışma takvimi ve yaklaşan teslimler' },
  },
  {
    title: { en: 'TEKNOFEST Robotaxi · ROTA', tr: 'TEKNOFEST Robotaksi · ROTA' },
    text: {
      en: "I'm on the ROTA team's software group in TEKNOFEST Robotaxi (original vehicle category), working on simulation and integration. I build the virtual track and vehicle in CARLA and connect them to ROS 2, so the team can test perception, planning and control code in simulation.",
      tr: 'ROTA takımının TEKNOFEST Robotaksi (Özgün Araç) yazılım ekibinin bir parçasıyım. Simülasyon ve entegrasyon tarafında çalışıyorum: CARLA\'da sanal pisti ve aracı hazırlayıp ROS 2 ile bağlayarak, algılama, planlama ve kontrol kodlarının denenebileceği ortamı kuruyorum.',
    },
    stack: 'CARLA, ROS 2',
  },
  {
    title: { en: 'IEEE İKÇÜ Hub', tr: 'IEEE İKÇÜ Hub' },
    text: {
      en: "Our student branch's internal operations portal, built in TechOps, where I made a major contribution. Members send petitions through role-based approval chains and get a document number anyone can verify online. It also handles meeting minutes, room booking and inventory, and runs on Firebase's free plan.",
      tr: "Öğrenci kolumuzun TechOps'ta geliştirilen ve büyük katkı verdiğim iç operasyon portalı. Üyeler dilekçelerini rol bazlı onay zincirinden geçirir ve herkesin çevrimiçi doğrulayabildiği bir evrak numarası alır. Toplantı tutanakları, oda rezervasyonu ve demirbaş takibi de burada; Firebase'in ücretsiz planında çalışıyor.",
    },
    stack: 'TypeScript, Firebase',
    link: 'https://github.com/goktug01-dev/ieee-hub',
  },
  {
    title: { en: 'Hutbe Sunum Asistanı', tr: 'Hutbe Sunum Asistanı' },
    text: {
      en: "A web app that turns Diyanet's Friday sermon PDFs into a PowerPoint presentation in seconds, one sentence per slide. It runs in the browser on phone or desktop with nothing to install. I made it as a gift for my father.",
      tr: "Diyanet'in cuma hutbesi PDF'lerini saniyeler içinde, her cümle ayrı slaytta olacak şekilde PowerPoint sunumuna dönüştüren bir web uygulaması. Kurulum gerektirmeden telefonda ya da bilgisayarda tarayıcıdan çalışıyor. Babama hediye olarak yaptım.",
    },
    stack: 'Python, Streamlit',
    wide: true,
    link: 'https://github.com/goktug01-dev/HutbeSunumAsistani',
    image: hutbeShot,
    imageAlt: { en: 'Hutbe Sunum Asistanı web interface', tr: 'Hutbe Sunum Asistanı web arayüzü' },
  },
]

const text = {
  en: { title: 'Projects', github: 'View on GitHub →' },
  tr: { title: 'Projeler', github: "GitHub'da incele →" },
}

function Projects() {
  const { lang } = useLang()
  const t = text[lang]

  return (
    <section id="projects">
      <h2>{t.title}</h2>
      <div className="projects-grid">
        {projects.map((item) => (
          <article className={item.wide ? 'card project wide' : 'card project'} key={item.title.en}>
            {item.image && (
              <img
                className="card-img"
                src={item.image}
                alt={item.imageAlt[lang]}
                loading="lazy"
              />
            )}
            <div className="project-body">
              <h3>{item.title[lang]}</h3>
              <p>{item.text[lang]}</p>
              <p className="stack">{item.stack}</p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer">
                  {t.github}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
