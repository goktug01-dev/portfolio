import { useLang } from '../lang'

const text = {
  en: {
    title: 'About Me',
    intro:
      "I'm a first-year Computer Engineering student at İzmir Katip Çelebi University. I'm interested in embedded software and image processing, and I'm building my skills in C and ROS 2 by working on real projects with my teams.",
    highlights: [
      {
        title: 'Vice Chair',
        org: 'IEEE İKÇÜ',
        text: 'I serve on the Executive Board of our IEEE student branch. As a team we organised Career Days with major companies and more than 1,000 attendees, a prompt competition and a seminar on algorithms.',
      },
      {
        title: 'Intern',
        org: 'IEEE İKÇÜ TechOps',
        text: "I'm an intern in TechOps, the branch's technical operations and infrastructure department.",
      },
      {
        title: 'Software Team',
        org: 'ROTA',
        text: "I'm on the ROTA team's software team in the TEKNOFEST Robotaxi (autonomous taxi) category, working with ROS 2.",
      },
      {
        title: 'Interests',
        text: 'Embedded software and image processing, built on a solid foundation in C. I also want to carry my interest in simulation over to aviation, starting with FPV drones.',
      },
    ],
  },
  tr: {
    title: 'Hakkımda',
    intro:
      "İzmir Katip Çelebi Üniversitesi'nde Bilgisayar Mühendisliği birinci sınıf öğrencisiyim. Gömülü yazılım ve görüntü işlemeyle ilgileniyorum; ekiplerimle gerçek projelerde çalışarak C ve ROS 2 becerilerimi geliştiriyorum.",
    highlights: [
      {
        title: 'Başkan Yardımcısı',
        org: 'IEEE İKÇÜ',
        text: "IEEE Öğrenci Kolumuzun Yönetim Kurulu'ndayım. Ekip olarak büyük firmaların katıldığı, 1000'den fazla kişinin geldiği Kariyer Günleri'ni, bir prompt yarışmasını ve algoritma seminerini düzenledik.",
      },
      {
        title: 'Stajyer',
        org: 'IEEE İKÇÜ TechOps',
        text: "Kolun teknik operasyon ve altyapı birimi olan TechOps'ta stajyerim.",
      },
      {
        title: 'Yazılım Ekibi',
        org: 'ROTA',
        text: 'ROTA takımının TEKNOFEST Robotaksi kategorisindeki yazılım ekibinde ROS 2 ile çalışıyorum.',
      },
      {
        title: 'İlgi Alanları',
        text: "Sağlam bir C temeli üzerine gömülü yazılım ve görüntü işleme. Simülasyona olan ilgimi FPV drone'larla havacılığa da taşımak istiyorum.",
      },
    ],
  },
}

function About() {
  const { lang } = useLang()
  const t = text[lang]

  return (
    <section id="about">
      <h2>{t.title}</h2>
      <p>{t.intro}</p>
      <div className="highlights">
        {t.highlights.map((item, i) => (
          <div className="card" key={i}>
            <h3>{item.title}</h3>
            {item.org && <p className="card-org">{item.org}</p>}
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
