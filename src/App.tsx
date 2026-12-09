import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  ChevronDown,
  Download,
  MessageCircle,
  Share2,
  Heart,
  MapPin,
  Menu,
  Pause,
  Play,
  X,
} from 'lucide-react'
import invitationImage from './assets/annonce-mariage.webp'
import './App.css'

const weddingWhatsAppNumber = '2290196156862'

const navItems = [
  ['accueil', 'Accueil'],
  ['chanson', 'Notre chanson'],
  ['histoire', 'Notre histoire'],
  ['details', 'Le détail'],
  ['programme', 'Programme'],
  ['galerie', 'Galerie'],
  ['rsvp', 'RSVP'],
]

const galleryPhotos = Object.entries(
  import.meta.glob<string>('../galerie/*.webp', {
    eager: true,
    import: 'default',
    query: '?url',
  }),
)
  .sort(([first], [second]) => first.localeCompare(second, 'fr', { numeric: true }))
  .filter((_, index) => ![6, 8, 10].includes(index))
  .map(([, src], index) => ({
    src,
    alt: 'Photo de Judes et Rolande — souvenir ' + String(index + 1).padStart(2, '0'),
  }))

const heroSlides = [
  {
    src: '/mariage-judes-rolande.webp',
    alt: 'Judes et Rolande le jour de leur mariage',
  },
  {
    src: '/rolande-portrait.webp',
    alt: 'Portrait de Rolande',
  },
  {
    src: '/judes-portrait.webp',
    alt: 'Portrait de Judes',
  },
]

type LyricCaption = {
  start: number
  text: string
}

const lyricCaptions: LyricCaption[] = [
  { start: 14.7, text: 'Aujourd’hui est un jour de bonheur,' },
  { start: 18.82, text: 'Deux âmes, une promesse, un seul cœur.' },
  { start: 23.1, text: 'Judes et Rolande, devant Dieu réunis,' },
  { start: 27.98, text: 'Que cette union dure toute la vie.' },
  { start: 30, text: 'Judes a trouvé son bonheur auprès de Rolande,' },
  { start: 34.84, text: 'Deux cœurs amoureux, une histoire magnifique.' },
  { start: 40, text: 'Dans les joies, dans les peines, vous marcherez ensemble,' },
  { start: 44.16, text: 'Avec la foi en Dieu, rien ne vous désassemble.' },
  { start: 48.72, text: 'Aujourd’hui, vous écrivez une nouvelle histoire,' },
  { start: 57.26, text: 'Un amour éternel, une même trajectoire.' },
  { start: 63.58, text: 'Judes et Rolande, oh oh oh !' },
  { start: 65.58, text: 'Que Dieu bénisse votre amour !' },
  { start: 71.66, text: 'Judes et Rolande, oh oh oh !' },
  { start: 76.22, text: 'Restez unis pour toujours !' },
  { start: 79.82, text: 'Main dans la main, cœur contre cœur,' },
  { start: 82.52, text: 'Que votre maison déborde de bonheur.' },
  { start: 87.74, text: 'Un seul amour, une seule famille,' },
  { start: 90.36, text: 'Que Dieu vous accompagne toute la vie !' },
  { start: 96.5, text: 'Mael, le grand frère, Nathan, le petit,' },
  { start: 100.72, text: 'Deux beaux cadeaux, deux trésors de la vie.' },
  { start: 104.74, text: 'Que leur enfance soit remplie de bonheur,' },
  { start: 108.96, text: 'Et qu’ils grandissent entourés de votre amour.' },
  { start: 112.56, text: 'Papa et maman, restez toujours unis,' },
  { start: 116.68, text: 'Vous êtes leur exemple, leur plus belle harmonie.' },
  { start: 120.92, text: 'Comme il est écrit dans Genèse deux, verset vingt-quatre :' },
  { start: 124.66, text: '« L’homme quittera son père et sa mère,' },
  { start: 126.66, text: 'S’attachera à sa femme,' },
  { start: 128.86, text: 'Et les deux deviendront une seule chair. »' },
  { start: 136.88, text: 'Que cette parole soit votre fondation,' },
  { start: 141.94, text: 'Que Dieu demeure au cœur de votre maison.' },
  { start: 144.44, text: 'Judes et Rolande, oh oh oh !' },
  { start: 148.7, text: 'Que Dieu bénisse votre amour !' },
  { start: 152.44, text: 'Mael et Nathan, chantez avec nous !' },
  { start: 156.68, text: 'Aujourd’hui, c’est la fête de l’amour !' },
  { start: 160.44, text: 'Le vingt-trois décembre, un jour béni,' },
  { start: 163.16, text: 'Deux belles promesses, unis pour la vie !' },
  { start: 166.44, text: 'Judes et Rolande, que le bonheur vous sourie,' },
  { start: 171.44, text: 'Et que Dieu garde votre famille !' },
  { start: 175.12, text: 'Judes et Rolande…' },
  { start: 181.3, text: 'Pour aujourd’hui, pour demain,' },
  { start: 184.34, text: 'Et pour toute la vie.' },
  { start: 185.5, text: 'Amen !' },
]

function getCountdown() {
  const wedding = new Date('2026-12-23T09:00:00+01:00').getTime()
  const distance = Math.max(wedding - Date.now(), 0)
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
  }
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60)
  return `${minutes}:${String(remainder).padStart(2, '0')}`
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [countdown, setCountdown] = useState(getCountdown)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const [rsvpStatus, setRsvpStatus] = useState('')
  const [guestStatus, setGuestStatus] = useState('')
  const [heroIndex, setHeroIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isSongPlaying, setIsSongPlaying] = useState(false)
  const [songTime, setSongTime] = useState(0)
  const [songDuration, setSongDuration] = useState(0)
  const [songStatus, setSongStatus] = useState('')
  const audioRef = useRef<HTMLAudioElement>(null)
  const [invitationShareStatus, setInvitationShareStatus] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const updateProgress = () => {
      setShowBackToTop(window.scrollY > 320)
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress =
        window.scrollY < 2 || scrollableHeight <= 0
          ? 0
          : Math.min((window.scrollY / scrollableHeight) * 100, 100)
      setScrollProgress(progress)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [lightbox])

  const countdownItems = useMemo(
    () => [
      ['Jours', countdown.days],
      ['Heures', countdown.hours],
      ['Minutes', countdown.minutes],
      ['Secondes', countdown.seconds],
    ],
    [countdown],
  )
  const activeLyric = lyricCaptions.reduce<LyricCaption | null>(
    (active, lyric) => (songTime >= lyric.start ? lyric : active),
    null,
  )

  async function shareInvitation() {
    const url = window.location.href.split('#')[0] + '#annonce'
    const shareData: ShareData = {
      title: 'Annonce de mariage — Judes & Rolande',
      text: 'Judes & Rolande vous invitent à célébrer leur mariage le 23 décembre 2026.',
      url,
    }

    try {
      const response = await fetch(invitationImage)
      const imageBlob = await response.blob()
      const imageFile = new File([imageBlob], 'Annonce de mariage - Judes et Rolande.webp', {
        type: imageBlob.type || 'image/png',
      })
      if (navigator.canShare?.({ files: [imageFile] })) {
        await navigator.share({ ...shareData, files: [imageFile] })
      } else if (navigator.share) {
        await navigator.share(shareData)
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url)
        setInvitationShareStatus('Le lien de l’annonce a été copié.')
      } else {
        setInvitationShareStatus('Le partage n’est pas disponible sur cet appareil.')
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      setInvitationShareStatus('Le partage n’a pas pu démarrer. Téléchargez l’image ou utilisez WhatsApp.')
    }
  }
  async function toggleSongPlayback() {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setIsSongPlaying(true)
        setSongStatus('')
      } catch {
        setSongStatus('La lecture n’a pas pu démarrer. Merci de réessayer.')
      }
      return
    }

    audio.pause()
    setIsSongPlaying(false)
  }

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setRsvpStatus('')
    const data = new FormData(event.currentTarget)
    const fullName = String(data.get('fullName') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const attendance = String(data.get('attendance') || '')
    const guestCount = String(data.get('guestCount') || '1')

    if (!fullName || !phone || !attendance) {
      setRsvpStatus('Veuillez remplir tous les champs obligatoires.')
      return
    }

    const attendanceLabel =
      attendance === 'present'
        ? 'Je serai présent(e)'
        : 'Je ne pourrai pas être présent(e)'
    const message = [
      'Bonjour Judes et Rolande,',
      '',
      'Voici ma réponse pour votre mariage du 23 décembre 2026 :',
      'Nom et prénom : ' + fullName,
      'Mon numéro de téléphone : ' + phone,
      'Réponse : ' + attendanceLabel,
      'Nombre de personnes : ' + guestCount,
      '',
      'À bientôt !',
    ].join('\n')

    window.open(
      'https://wa.me/' + weddingWhatsAppNumber + '?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer',
    )
    setRsvpStatus('Votre réponse est prête dans WhatsApp. Appuyez sur « Envoyer » pour la transmettre.')
  }

  function submitGuestbook(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setGuestStatus('')
    const data = new FormData(event.currentTarget)
    const senderName = String(data.get('senderName') || '').trim()
    const messageText = String(data.get('message') || '').trim()

    if (!senderName || !messageText) {
      setGuestStatus('Veuillez renseigner votre nom et votre message.')
      return
    }

    const message = [
      'Bonjour Judes et Rolande,',
      '',
      'Un mot pour les mariés de la part de ' + senderName + ' :',
      messageText,
    ].join('\n')

    window.open(
      'https://wa.me/' + weddingWhatsAppNumber + '?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer',
    )
    setGuestStatus('Votre message est prêt dans WhatsApp. Appuyez sur « Envoyer » pour le transmettre.')
  }

  return (
    <>
      <div
        className={`scroll-progress${scrollProgress > 0 ? ' scroll-progress-visible' : ''}`}
        role="progressbar"
        aria-label="Progression du défilement"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <span style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      </div>
      <AnimatePresence>
        {showBackToTop && (
          <motion.a
            className="back-to-top"
            href="#accueil"
            aria-label="Remonter en haut de la page"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <ArrowUp size={20} aria-hidden="true" />
          </motion.a>
        )}
      </AnimatePresence>
      <header className="header">
        <a className="monogram" href="#accueil" aria-label="Retour à l'accueil">
          J R
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navigation principale">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="accueil" className="hero-section">
          <div className="hero-photo-placeholder">
            <AnimatePresence initial={false}>
              <motion.img
                key={heroSlides[heroIndex].src}
                src={heroSlides[heroIndex].src}
                alt={heroSlides[heroIndex].alt}
                loading={heroIndex === 0 ? 'eager' : 'lazy'}
                fetchPriority={heroIndex === 0 ? 'high' : 'auto'}
                initial={{ opacity: 0, scale: 1.045 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="hero-slide-dots" aria-label="Sélectionner une photographie">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.src}
                  className={index === heroIndex ? 'active' : ''}
                  aria-label={`Afficher ${slide.alt}`}
                  aria-current={index === heroIndex ? 'true' : undefined}
                  onClick={() => setHeroIndex(index)}
                />
              ))}
            </div>
          </div>
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <p className="eyebrow">Ensemble pour toujours</p>
            <h1>
              Judes <span>&</span> Rolande
            </h1>
            <p className="hero-quote">Deux vies, un amour, une alliance pour la vie.</p>
            <div className="hero-date-row">
              <p className="hero-date">23 décembre 2026</p>
              <a className="scroll-cue" href="#histoire" aria-label="Faire défiler">
                <ChevronDown size={22} />
              </a>
            </div>
            <div className="countdown" aria-label="Compte à rebours avant le mariage">
              {countdownItems.map(([label, value]) => (
                <div className="countdown-item" key={label}>
                  <strong>{String(value).padStart(2, '0')}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#histoire">
                Découvrir notre histoire
              </a>
              <a className="button button-outline" href="#rsvp">
                Confirmer ma présence
              </a>
            </div>
          </motion.div>
        </section>

        <section id="chanson" className="love-song section">
          <motion.div className="love-song-content" initial={{ opacity: 0, x: -34 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.18 }} transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow">Une mélodie à nous</p>
            <h2>Notre chanson d’amour</h2>
            <p className="love-song-intro">
              Parce que certaines histoires méritent leur propre mélodie...
            </p>
            <p className="love-song-names">Judes &amp; Rolande</p>
            <p className="love-song-copy">
              Une chanson, une histoire, un amour pour la vie. Appuyez sur le bouton
              Play pour écouter la chanson.
            </p>
            <div className="audio-player">
              <audio
                ref={audioRef}
                src="/chanson-judes-rolande.mp3"
                preload="metadata"
                onLoadedMetadata={(event) => setSongDuration(event.currentTarget.duration)}
                onDurationChange={(event) => setSongDuration(event.currentTarget.duration)}
                onTimeUpdate={(event) => setSongTime(event.currentTarget.currentTime)}
                onEnded={() => setIsSongPlaying(false)}
                onError={() => {
                  setIsSongPlaying(false)
                  setSongStatus('La chanson n’a pas pu être chargée.')
                }}
              />
              <button
                className="audio-play"
                type="button"
                onClick={toggleSongPlayback}
                aria-label={isSongPlaying ? 'Mettre la chanson en pause' : 'Écouter la chanson'}
              >
                {isSongPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
              </button>
              <div className="audio-track">
                <input
                  type="range"
                  min={0}
                  max={songDuration || 0}
                  step={0.1}
                  value={Math.min(songTime, songDuration || 0)}
                  aria-label="Progression de la chanson"
                  onChange={(event) => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = Number(event.currentTarget.value)
                    }
                  }}
                  disabled={!songDuration}
                  style={{
                    '--audio-progress': `${songDuration ? (songTime / songDuration) * 100 : 0}%`,
                  } as CSSProperties}
                />
                <div className="audio-time" aria-live="off">
                  <span>{formatTime(songTime)}</span>
                  <span>{formatTime(songDuration)}</span>
                </div>
              </div>
            </div>
            <div className="lyrics-caption" aria-live="polite" aria-atomic="true">
              <p className="eyebrow">Paroles synchronisées</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  className="lyrics-caption-line"
                  key={activeLyric?.start ?? 'waiting'}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  {activeLyric?.text ?? 'Les paroles s’afficheront au fil de l’écoute.'}
                </motion.p>
              </AnimatePresence>
            </div>
            {songStatus && <p className="audio-status" role="status">{songStatus}</p>}
            <div className="song-downloads">
              <a
                className="song-download song-download-primary"
                href="/chanson-judes-rolande.mp3"
                download="Deux belles promesses - Judes et Rolande.mp3"
              >
                <Download size={15} aria-hidden="true" />
                Télécharger la chanson
              </a>
              <a
                className="song-download"
                href="/paroles-deux-belles-promesses-judes-rolande.pdf"
                download="Paroles - Deux belles promesses.pdf"
              >
                <Download size={15} aria-hidden="true" />
                Télécharger les paroles
              </a>
            </div>
          </motion.div>
        </section>

        <motion.section
          id="histoire"
          className="story section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.7 }}
        >
          <div className="story-photo">
            <img
              src="/judes-rolande-apres-musique.webp"
              alt="Judes et Rolande assis côte à côte"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Bienvenue</p>
            <h2>Notre histoire</h2>
            <p className="story-lead">
              Chaque histoire d’amour est unique. Voici celle que nous avons hâte de
              célébrer avec vous.
            </p>
            <p>
              [Texte provisoire — racontez ici votre rencontre, le lieu, le moment où
              tout a commencé et les souvenirs qui vous ont rapprochés.]
            </p>
            <p>
              [Texte provisoire — partagez ici les étapes importantes de votre
              histoire, puis vos projets pour l’avenir.]
            </p>
            <p className="signature">Judes &amp; Rolande</p>
          </div>
        </motion.section>

        <section id="annonce" className="invitation-section section" aria-labelledby="invitation-title">
          <motion.div
            className="invitation-layout"
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.16 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="invitation-copy">
              <p className="eyebrow">Une date à retenir</p>
              <h2 id="invitation-title">Notre annonce de mariage</h2>
              <p>
                Le 23 décembre 2026, nous serons heureux de célébrer notre union
                avec vous. Découvrez et partagez notre invitation.
              </p>
              <div className="invitation-actions">
                <a
                  className="invitation-action invitation-action-primary"
                  href={invitationImage}
                  download="Annonce de mariage - Judes et Rolande.webp"
                >
                  <Download size={16} aria-hidden="true" />
                  Télécharger l’affiche
                </a>
                <button className="invitation-action" type="button" onClick={shareInvitation}>
                  <Share2 size={16} aria-hidden="true" />
                  Partager l’affiche
                </button>
                <a
                  className="invitation-action invitation-whatsapp"
                  href={'https://wa.me/?text=' + encodeURIComponent('Judes & Rolande vous invitent à célébrer leur mariage le 23 décembre 2026. ' + window.location.href.split('#')[0] + '#annonce')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Partager sur WhatsApp
                </a>
              </div>
              <p className="invitation-share-note" role="status" aria-live="polite">
                {invitationShareStatus || 'Le partage natif permet aussi d’envoyer l’image sur les réseaux et applications disponibles.'}
              </p>
            </div>
            <motion.a
              className="invitation-artwork"
              href={invitationImage}
              target="_blank"
              rel="noreferrer"
              aria-label="Ouvrir l’annonce de mariage en grand format"
              whileHover={{ y: -8, rotate: 0.5 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            >
              <span className="invitation-artwork-glow" aria-hidden="true" />
              <img
                src={invitationImage}
                alt="Annonce du mariage de Rolande et Judes, le 23 décembre 2026"
                loading="lazy"
              />
            </motion.a>
          </motion.div>
        </section>
        <section id="details" className="details section">
          <motion.div className="section-heading" initial={{ opacity: 0, y: -24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow">Le jour de notre union</p>
            <h2>Chaque instant est précieux</h2>
          </motion.div>
          <motion.div className="weekend" initial={{ opacity: 0, scale: 0.97, y: 22 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: false, amount: 0.12 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <article className="weekend-card">
              <img src="/accueil-invites.webp" alt="" loading="lazy" decoding="async" />
              <span className="weekend-card-number">01</span>
              <div className="weekend-card-content">
                <h3>La rencontre</h3>
                <p>Accueil des invités</p>
                <strong>08h30</strong>
              </div>
            </article>
            <article className="weekend-card">
              <img src="/mairie-cotonou.webp" alt="" loading="lazy" decoding="async" />
              <span className="weekend-card-number">02</span>
              <div className="weekend-card-content">
                <h3>La cérémonie civile</h3>
                <p>Mairie de Cotonou</p>
                <strong>09h00</strong>
              </div>
            </article>
            <article className="weekend-card weekend-card-religious">
              <img src="/impact-centre-chretien.webp" alt="" loading="lazy" decoding="async" />
              <span className="weekend-card-number">03</span>
              <div className="weekend-card-content">
                <h3>La cérémonie religieuse</h3>
                <p>Impact Centre Chrétien</p>
                <strong>11h00</strong>
              </div>
            </article>
            <article className="weekend-card">
              <img src="/mariage-judes-rolande.webp" alt="" loading="lazy" decoding="async" />
              <span className="weekend-card-number">04</span>
              <div className="weekend-card-content">
                <h3>La célébration</h3>
                <p>Réception &amp; joie</p>
                <strong>À suivre</strong>
              </div>
            </article>
          </motion.div>
        </section>

        <motion.section
          id="programme"
          className="programme section"
          initial={{ opacity: 0, x: 38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-heading section-heading-light">
            <p className="eyebrow">23 décembre 2026</p>
            <h2>Le programme</h2>
          </div>
          <div className="programme-grid">
            <motion.article className="programme-card" initial={{ opacity: 0, y: 28, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
              <p className="card-number">01</p>
              <p className="eyebrow">Cérémonie civile</p>
              <h3>Mairie de Cotonou</h3>
              <div className="programme-meta">
                <span>23 décembre 2026</span>
                <span>09h00</span>
              </div>
              <a
                className="map-link"
                href="https://www.google.com/maps/search/?api=1&query=Mairie+de+Cotonou"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} /> Ouvrir dans Google Maps
              </a>
            </motion.article>
            <motion.article className="programme-card" initial={{ opacity: 0, y: 28, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
              <p className="card-number">02</p>
              <p className="eyebrow">Cérémonie religieuse</p>
              <h3>Impact Centre Chrétien</h3>
              <p className="address">
                Saint-Michel, rue de l’église catholique, immeuble Nasuba
              </p>
              <div className="programme-meta">
                <span>23 décembre 2026</span>
                <span>11h00</span>
              </div>
              <a
                className="map-link"
                href="https://www.google.com/maps/search/?api=1&query=Impact+Centre+Chrétien+Saint-Michel+Cotonou+Nasuba"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} /> Ouvrir dans Google Maps
              </a>
            </motion.article>
          </div>
        </motion.section>

        <section id="galerie" className="gallery section">
          <motion.div className="section-heading" initial={{ opacity: 0, y: 20, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow">Souvenirs</p>
            <h2>Notre galerie</h2>
          </motion.div>
          <div className="gallery-grid">
            {galleryPhotos.map((photo, index) => (
              <motion.button
                className={'gallery-item gallery-item-' + ((index % 6) + 1)}
                type="button"
                key={photo.src}
                onClick={() => setLightbox(photo)}
                aria-label={'Afficher : ' + photo.alt}
                initial={{ opacity: 0, y: 26, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.14 }}
                transition={{
                  duration: 0.62,
                  delay: Math.min((index % 6) * 0.07, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                <span>Souvenir {String(index + 1).padStart(2, '0')}</span>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="rsvp" className="rsvp section">
                    <motion.div className="rsvp-copy" initial={{ opacity: 0, y: 30, scale: 0.985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, amount: 0.22 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow">RSVP</p>
            <h2>Confirmez votre présence</h2>
            <p className="rsvp-intro">
              Nous serions heureux de vous compter parmi nous.
            </p>
            <form onSubmit={submitRsvp}>
              <div className="form-grid">
                <label>
                  Nom et prénom
                  <input name="fullName" type="text" required />
                </label>
                <label>
                  Numéro de téléphone
                  <input name="phone" type="tel" required />
                </label>
              </div>
              <fieldset>
                <legend>Votre réponse</legend>
                <label className="radio-label">
                  <input type="radio" name="attendance" value="present" required />
                  Je serai présent(e)
                </label>
                <label className="radio-label">
                  <input type="radio" name="attendance" value="absent" />
                  Je ne pourrai pas être présent(e)
                </label>
              </fieldset>
              <label>
                Nombre de personnes participantes
                <select name="guestCount" defaultValue="1">
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              </label>
              <button className="button button-dark" type="submit">
                Envoyer ma réponse
              </button>
              {rsvpStatus && <p className="form-status" role="status">{rsvpStatus}</p>}
            </form>
          </motion.div>
        </section>

        <section className="guestbook section">
          <motion.div className="guestbook-copy" initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.22 }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow">Livres d’or</p>
            <h2>Un mot pour les mariés</h2>
            <p>
              Partagez vos vœux et vos plus beaux messages pour Judes et Rolande.
            </p>
          </motion.div>
          <motion.form className="guestbook-form" initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.22 }} transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }} onSubmit={submitGuestbook}>
            <label>
              Nom de l’expéditeur
              <input name="senderName" type="text" required />
            </label>
            <label>
              Votre message
              <textarea name="message" rows={4} required />
            </label>
            <button className="button button-outline-dark" type="submit">
              Envoyer mon message
            </button>
            {guestStatus && <p className="form-status" role="status">{guestStatus}</p>}
          </motion.form>
        </section>
      </main>

      <footer>
        <Heart size={18} strokeWidth={1} />
        <p className="footer-names">Judes &amp; Rolande</p>
        <p>Deux vies, un amour, une alliance pour la vie.</p>
        <p className="footer-date">23 décembre 2026</p>
        <span>Merci de partager ce jour avec nous.</span>
      </footer>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
              <button className="lightbox-close" type="button" aria-label="Fermer" onClick={() => setLightbox(null)}>
                <X size={24} />
              </button>
              <img className="gallery-lightbox-image" src={lightbox.src} alt={lightbox.alt} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
