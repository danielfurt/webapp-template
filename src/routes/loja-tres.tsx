import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/loja-tres')({ component: LojaTres })

const R = '#DE0C15'
const PINK = '#FFE6E6'
const BLK = '#0D0D0D'
const WHT = '#FFFFFF'
const OFF = '#F9F7F5'
const GRAY = '#767676'

const LOGO =
  'https://lojatres.vtexassets.com/assets/vtex/assets-builder/lojatres.store-theme/3.0.345/icons/logolojas___dda57d8cf60463240e9498985a771dcc.svg'

function LojaTres() {
  return (
    <div
      style={{
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        background: WHT,
        color: BLK,
        overflowX: 'hidden',
        lineHeight: 1.6,
      }}
    >
      <Hero />
      <BrandStory />
      <Positioning />
      <TargetAudience />
      <ToneOfVoice />
      <VisualIdentity />
      <Values />
      <Strategy />
    </div>
  )
}

/* ─── helpers ─────────────────────────────────────────────── */

function SectionLabel({
  children,
  light,
}: {
  children: React.ReactNode
  light?: boolean
}) {
  return (
    <p
      style={{
        fontSize: 10,
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        color: light ? 'rgba(255,255,255,0.4)' : R,
        fontWeight: 700,
        margin: '0 0 36px 0',
      }}
    >
      {children}
    </p>
  )
}

/* ─── HERO ────────────────────────────────────────────────── */

function Hero() {
  return (
    <section
      style={{
        background: BLK,
        color: WHT,
        minHeight: 'calc(100svh - 52px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 5%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative ghost "3" */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          right: '-4%',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 'clamp(200px, 38vw, 520px)',
          fontWeight: 900,
          lineHeight: 1,
          color: 'rgba(255,255,255,0.025)',
          letterSpacing: '-0.05em',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        3
      </div>

      <img
        src={LOGO}
        alt="Loja Três"
        style={{ height: 36, filter: 'invert(1)', marginBottom: 52 }}
      />

      <SectionLabel light>Análise de Marca · 2026</SectionLabel>

      <h1
        style={{
          fontSize: 'clamp(38px, 8.5vw, 100px)',
          fontWeight: 300,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          maxWidth: 900,
          margin: '0 auto 52px',
          color: WHT,
        }}
      >
        Uma marca feita
        <br />
        <em style={{ fontStyle: 'italic' }}>por você</em>
        <br />
        e para você.
      </h1>

      <p
        style={{
          fontSize: 11,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.28)',
        }}
      >
        #tresporvoces
      </p>

      {/* Red bottom stripe */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: R,
        }}
      />
    </section>
  )
}

/* ─── BRAND STORY ─────────────────────────────────────────── */

function BrandStory() {
  return (
    <section style={{ padding: '100px 5%' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.25fr)',
            gap: 'clamp(40px,8vw,120px)',
            alignItems: 'center',
          }}
        >
          {/* Big logotype block */}
          <div>
            <div
              style={{
                fontSize: 'clamp(68px,16vw,200px)',
                fontWeight: 900,
                lineHeight: 0.88,
                color: R,
                letterSpacing: '-0.04em',
                marginBottom: 48,
              }}
            >
              A<br />
              LOJA<br />
              TRÊS
            </div>

            <div style={{ display: 'flex', gap: 'clamp(20px,4vw,48px)' }}>
              {[
                ['3', 'fundadores'],
                ['10', 'lojas'],
                ['RJ+SP', 'estados'],
              ].map(([num, label]) => (
                <div key={label}>
                  <div
                    style={{
                      fontSize: 'clamp(22px,3.5vw,38px)',
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {num}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: GRAY,
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      marginTop: 6,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Story text */}
          <div>
            <SectionLabel>A Marca</SectionLabel>
            <p
              style={{
                fontSize: 'clamp(17px,2.4vw,22px)',
                fontWeight: 300,
                lineHeight: 1.65,
                marginBottom: 28,
              }}
            >
              Fundada no <strong>Rio de Janeiro</strong> por{' '}
              <strong>Guta, Fernanda e Chico Bion</strong> — mãe e dois filhos —
              a Loja Três é uma marca de moda feminina com alma colaborativa e
              produção 100% brasileira.
            </p>
            <p
              style={{
                fontSize: 16,
                color: GRAY,
                lineHeight: 1.85,
                marginBottom: 20,
              }}
            >
              A marca pesquisa, desenvolve, produz, comunica e comercializa suas
              peças integralmente, com foco em estética atemporal e qualidade
              acessível. Sua sede em Benfica, RJ, é onde costureiras, modelistas
              e estilistas dão vida às coleções a cada dia.
            </p>
            <p style={{ fontSize: 16, color: GRAY, lineHeight: 1.85 }}>
              Transparência é um pilar estrutural: as pessoas por trás das peças
              aparecem nas etiquetas, no site e nas lojas — um diferencial que
              separa a Loja Três de qualquer marca convencional.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── POSITIONING ─────────────────────────────────────────── */

function Positioning() {
  const pillars = [
    {
      title: 'Made in Brazil',
      body: 'Toda a cadeia produtiva acontece no Brasil. Um compromisso com o trabalho nacional e com a qualidade de cada peça.',
    },
    {
      title: 'Preço Justo',
      body: 'Posicionada entre o fast fashion e o luxo. Um vestido custa em média R$ 150 — moda de verdade sem exclusão.',
    },
    {
      title: 'Estética Atemporal',
      body: 'Peças projetadas para durar além da estação. Estilo que não envelhece porque foi feito com cuidado e intenção.',
    },
  ]

  return (
    <section style={{ background: R, color: WHT, padding: '100px 5%' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <SectionLabel light>Posicionamento de Mercado</SectionLabel>

        <h2
          style={{
            fontSize: 'clamp(30px,6vw,76px)',
            fontWeight: 300,
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            maxWidth: 860,
            marginBottom: 72,
          }}
        >
          O melhor e o mais bonito
          <br />
          da moda feminina brasileira.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: '0 48px',
            borderTop: '1px solid rgba(255,255,255,0.25)',
            paddingTop: 48,
          }}
        >
          {pillars.map(({ title, body }) => (
            <div key={title}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  marginBottom: 18,
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                {title}
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.8, fontWeight: 300 }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── TARGET AUDIENCE ─────────────────────────────────────── */

function TargetAudience() {
  const tags = [
    'Mulher urbana',
    '25–45 anos',
    'Classe média–alta',
    'Carioca de alma',
    'Consumo consciente',
    'Antenada em moda',
    'Valoriza o nacional',
    'Busca identidade própria',
    'Consome com intenção',
  ]

  return (
    <section style={{ padding: '100px 5%', background: OFF }}>
      <div
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
          gap: 'clamp(40px,8vw,120px)',
          alignItems: 'center',
        }}
      >
        <div>
          <SectionLabel>Público-Alvo</SectionLabel>
          <h2
            style={{
              fontSize: 'clamp(26px,5vw,58px)',
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: 36,
            }}
          >
            Para a mulher que
            <br />
            <strong style={{ fontWeight: 800 }}>sabe quem ela é.</strong>
          </h2>
          <p style={{ fontSize: 17, color: GRAY, lineHeight: 1.85 }}>
            A Loja Três fala com uma mulher que consome com propósito. Ela quer
            peças bonitas, feitas com responsabilidade, que expressem sua
            identidade sem seguir tendências passageiras às cegas. Ela valoriza
            o que está por trás da etiqueta — e se encanta quando descobre que
            há uma costureira com nome e história nessa história.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                padding: '10px 18px',
                border: `1.5px solid ${BLK}`,
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: '0.02em',
                background: WHT,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── TONE OF VOICE ───────────────────────────────────────── */

function ToneOfVoice() {
  const attrs = [
    {
      word: 'Próximo',
      desc: 'Conversa como uma amiga que entende de moda — sem jargão, sem distância.',
    },
    {
      word: 'Autêntico',
      desc: 'Transparente sobre quem faz, como faz e por quê. Sem marketing vazio.',
    },
    {
      word: 'Carioca',
      desc: 'Leve, caloroso, sem frescura. Chique sem ser frio, elegante sem ser inacessível.',
    },
    {
      word: 'Inclusivo',
      desc: 'Fala com você — não com um arquétipo. A marca é feita por pessoas reais, para pessoas reais.',
    },
  ]

  return (
    <section style={{ background: BLK, color: WHT, padding: '100px 5%' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <SectionLabel light>Tom de Voz</SectionLabel>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2,1fr)',
            marginBottom: 64,
          }}
        >
          {attrs.map(({ word, desc }) => (
            <div
              key={word}
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: 36,
                paddingBottom: 36,
                paddingRight: 48,
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(26px,4.5vw,52px)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  marginBottom: 14,
                }}
              >
                {word}
              </div>
              <p
                style={{
                  fontSize: 15,
                  color: 'rgba(255,255,255,0.42)',
                  lineHeight: 1.8,
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Brand voice example */}
        <div
          style={{
            borderLeft: `3px solid ${R}`,
            paddingLeft: 32,
          }}
        >
          <p
            style={{
              fontSize: 'clamp(16px,2.4vw,26px)',
              fontWeight: 300,
              lineHeight: 1.55,
              color: 'rgba(255,255,255,0.8)',
              fontStyle: 'italic',
              margin: '0 0 14px',
            }}
          >
            "A Loja Três oferece o melhor e o mais bonito da moda feminina.
            Temos diversas peças, acessórios e muito mais, tudo de alta
            qualidade!"
          </p>
          <span
            style={{
              fontSize: 10,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.22)',
            }}
          >
            Voz da marca — direta, confiante e acolhedora
          </span>
        </div>
      </div>
    </section>
  )
}

/* ─── VISUAL IDENTITY ─────────────────────────────────────── */

function VisualIdentity() {
  const palette = [
    { hex: '#0D0D0D', name: 'Preto', role: 'Texto principal' },
    { hex: '#DE0C15', name: 'Vermelho', role: 'Acento · Links' },
    { hex: '#FFE6E6', name: 'Rosa', role: 'Fundo secundário' },
    { hex: '#FFFFFF', name: 'Branco', role: 'Fundo principal', hasBorder: true },
  ]

  return (
    <section style={{ padding: '100px 5%', background: WHT }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <SectionLabel>Identidade Visual</SectionLabel>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.1fr)',
            gap: 'clamp(40px,8vw,100px)',
            alignItems: 'start',
            marginBottom: 64,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 'clamp(24px,4vw,48px)',
                fontWeight: 300,
                lineHeight: 1.25,
                letterSpacing: '-0.02em',
                marginBottom: 28,
              }}
            >
              Limpa, moderna e sem
              <br />
              adornos desnecessários.
            </h2>
            <p
              style={{
                fontSize: 16,
                color: GRAY,
                lineHeight: 1.85,
                marginBottom: 18,
              }}
            >
              A identidade visual reflete a filosofia da marca: clareza,
              honestidade e qualidade. Alto contraste em preto e branco como
              base, vermelho para energia e chamada à ação, e rosa suave para
              acolhimento.
            </p>
            <p style={{ fontSize: 16, color: GRAY, lineHeight: 1.85 }}>
              Tipografia sans-serif limpa (Avenir Next / Helvetica Neue) e
              bordas sem arredondamento reforçam a precisão editorial — estética
              que une o jornalismo de moda à leveza carioca.
            </p>
          </div>

          {/* Palette */}
          <div>
            <div
              style={{
                marginBottom: 14,
                fontSize: 10,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: GRAY,
              }}
            >
              Paleta de Cores
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {palette.map(({ hex, name, role, hasBorder }) => (
                <div key={hex} style={{ flex: 1 }}>
                  <div
                    style={{
                      height: 100,
                      background: hex,
                      border: hasBorder ? '1px solid #E0E0E0' : 'none',
                    }}
                  />
                  <div style={{ paddingTop: 12 }}>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: BLK,
                        fontFamily: 'monospace',
                        marginBottom: 2,
                      }}
                    >
                      {hex}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: BLK }}>{name}</div>
                    <div style={{ fontSize: 10, color: GRAY }}>{role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Logo showcase */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'stretch' }}>
          {[
            { bg: OFF, filter: 'none', label: 'Versão Positiva', labelColor: GRAY },
            { bg: BLK, filter: 'invert(1)', label: 'Versão Negativa', labelColor: 'rgba(255,255,255,0.3)' },
            { bg: R, filter: 'invert(1)', label: 'Sobre Vermelho', labelColor: 'rgba(255,255,255,0.45)' },
          ].map(({ bg, filter, label, labelColor }) => (
            <div
              key={label}
              style={{
                flex: 1,
                background: bg,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '56px 40px',
                gap: 20,
              }}
            >
              <img
                src={LOGO}
                alt="Loja Três"
                style={{ height: 30, filter }}
              />
              <span
                style={{
                  fontSize: 10,
                  color: labelColor,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── VALUES ──────────────────────────────────────────────── */

function Values() {
  const items = [
    {
      n: '01',
      title: 'Transparência',
      body: 'Quem faz as roupas tem nome e rosto. Costureiras, modelistas e estilistas são protagonistas — e aparecem nas etiquetas para provar isso.',
    },
    {
      n: '02',
      title: 'Colaboração',
      body: 'Uma marca construída com e para as pessoas. O estilo é definido em conjunto, pela comunidade que consome, cria e dá vida à marca.',
    },
    {
      n: '03',
      title: 'Brasilidade',
      body: 'Orgulhosamente feita no Brasil. Da produção à comunicação, tudo tem sotaque carioca — e isso é motivo de orgulho, não de desculpa.',
    },
    {
      n: '04',
      title: 'Qualidade Acessível',
      body: 'Moda de qualidade não precisa ser sinônimo de exclusão. A Loja Três prova que é possível ser bonita, responsável e acessível.',
    },
  ]

  return (
    <section style={{ background: PINK, padding: '100px 5%' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <SectionLabel>Valores da Marca</SectionLabel>

        <h2
          style={{
            fontSize: 'clamp(26px,5vw,56px)',
            fontWeight: 300,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            marginBottom: 64,
            maxWidth: 520,
          }}
        >
          O que guia cada
          <br />
          decisão da marca.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 3 }}>
          {items.map(({ n, title, body }) => (
            <div
              key={n}
              style={{
                background: WHT,
                padding: 'clamp(32px,4vw,56px)',
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: R,
                  fontWeight: 800,
                  letterSpacing: '0.2em',
                  marginBottom: 24,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: 'clamp(18px,2.4vw,26px)',
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  marginBottom: 16,
                }}
              >
                {title}
              </div>
              <p style={{ fontSize: 15, color: GRAY, lineHeight: 1.8, margin: 0 }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── STRATEGY ────────────────────────────────────────────── */

function Strategy() {
  const stats = [
    ['10', 'lojas físicas'],
    ['RJ + SP', 'presença'],
    ['15%', 'OFF 1ª compra'],
  ]

  return (
    <section style={{ padding: '100px 5%', background: WHT }}>
      <div
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)',
          gap: 'clamp(40px,8vw,100px)',
          alignItems: 'center',
        }}
      >
        <div>
          <SectionLabel>Estratégia de Marca</SectionLabel>

          <h2
            style={{
              fontSize: 'clamp(34px,6.5vw,80px)',
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              marginBottom: 36,
              color: R,
            }}
          >
            #tres
            <br />
            porvoces
          </h2>

          <p
            style={{
              fontSize: 'clamp(16px,2vw,20px)',
              lineHeight: 1.8,
              color: GRAY,
              marginBottom: 22,
            }}
          >
            A estratégia da Loja Três é centrada na comunidade: a marca existe,
            cresce e se transforma{' '}
            <em>pelas pessoas</em> que a constroem e consomem. Não é uma marca
            que fala para o cliente — é uma marca que{' '}
            <strong style={{ color: BLK }}>conversa com ele</strong>.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.85,
              color: GRAY,
              marginBottom: 48,
            }}
          >
            Com presença multicanal — lojas físicas em RJ e SP, e-commerce com
            incentivo ao PIX (+5% OFF), cupom de boas-vindas (BEMVINDA15), app
            próprio e redes sociais engajadas — a Três une relacionamento humano
            com eficiência digital.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 'clamp(20px,5vw,56px)',
              borderTop: `2px solid ${BLK}`,
              paddingTop: 32,
            }}
          >
            {stats.map(([num, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: 'clamp(20px,3.5vw,36px)',
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: GRAY,
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginTop: 8,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA card */}
        <div
          style={{
            background: BLK,
            padding: 'clamp(40px,6vw,72px)',
            color: WHT,
            textAlign: 'center',
          }}
        >
          <img
            src={LOGO}
            alt="Loja Três"
            style={{
              height: 28,
              filter: 'invert(1)',
              display: 'block',
              margin: '0 auto 36px',
            }}
          />
          <p
            style={{
              fontSize: 'clamp(15px,1.8vw,19px)',
              fontWeight: 300,
              lineHeight: 1.65,
              marginBottom: 40,
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            Descubra o melhor e o mais bonito da moda feminina brasileira.
          </p>
          <a
            href="https://www.lojatres.com.br"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-block',
              background: R,
              color: WHT,
              padding: '14px 36px',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Visitar a Loja Três →
          </a>
          <div
            style={{
              marginTop: 32,
              fontSize: 10,
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.12em',
            }}
          >
            lojatres.com.br · @lojatres
          </div>
        </div>
      </div>
    </section>
  )
}
