'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchIcon from '@mui/icons-material/Search';
import { Reveal } from '../components/Reveal';
import styles from './FAQ.module.css';

const faqItems = [
  {
    id: '01',
    question: 'Como posso comprar?',
    keywords: 'comprar encomenda instagram carrinho site',
    content: (
      <p className={styles.answer}>
        Através do nosso site, clicando no carrinho no canto superior direito ou entrando em contacto direto pelo nosso Instagram{' '}
        <a href="https://www.instagram.com/surd.pt/" target="_blank" rel="noopener noreferrer">
          @surd.pt
        </a>.
      </p>
    ),
  },
  {
    id: '02',
    question: 'O que é o tratamento de imagem?',
    keywords: 'tratamento imagem edicao fundo brilho contraste texto preco',
    content: (
      <p className={styles.answer}>
        Consiste na modificação técnica da imagem: retirar fundos, ajustar brilho/contraste, colocar efeitos ou inserir texto.
        Cada encomenda inclui um número base de tratamentos; edições extra têm um custo de 1€ por imagem.
      </p>
    ),
  },
  {
    id: '03',
    question: 'Que tipos de corte existem?',
    keywords: 'corte circular quadrangular retangular customizado contorno',
    content: (
      <p className={styles.answer}>
        Oferecemos três opções: <strong>Circular</strong>, <strong>Quadrangular/Retangular</strong> e o <strong>Customizado</strong> (corte que segue exatamente o contorno do seu desenho).
      </p>
    ),
  },
  {
    id: '04',
    question: 'Quais as características das tatuagens?',
    keywords: 'tatuagens temporarias pele duracao eco criancas',
    content: (
      <ul className={styles.tattooList}>
        <li>Duração aproximada de 3-5 dias.</li>
        <li>Indicado para peles sensíveis e testadas dermatologicamente.</li>
        <li>Material seguro, não tóxico e eco-friendly.</li>
        <li>Recomendado para crianças a partir dos 3 anos.</li>
      </ul>
    ),
  },
  {
    id: '05',
    question: 'Como devo aplicar as tatuagens?',
    keywords: 'aplicar tatuagens passos agua papel',
    content: (
      <ol className={styles.stepsList}>
        <li>Limpe e seque bem a zona escolhida (sem pelos).</li>
        <li>Retire a película protetora sobre a tatuagem.</li>
        <li>Coloque o desenho sobre a pele.</li>
        <li>Umedeça o papel e pressione por alguns segundos.</li>
        <li>Retire o papel cuidadosamente e deixe secar.</li>
      </ol>
    ),
  },
  {
    id: '06',
    question: 'Como devo aplicar os stickers?',
    keywords: 'aplicar stickers bolhas superficie alinhamento dica',
    content: (
      <ol className={styles.stepsList}>
        <li>Certifique-se de que a superfície está limpa e seca.</li>
        <li>Remova a película protetora cuidadosamente.</li>
        <li>Posicione sem pressionar totalmente para garantir o alinhamento.</li>
        <li>
          Pressione do centro para as bordas para evitar bolhas.
          <div className={styles.subSteps}>
            <strong>Dica:</strong> Se surgirem bolhas, use um alfinete para perfurá-las e alise com um cartão.
          </div>
        </li>
        <li>Pressione bem os cantos para garantir a fixação final.</li>
      </ol>
    ),
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState('01');
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? faqItems.filter(
        (item) =>
          item.question.toLowerCase().includes(normalized) ||
          item.keywords.includes(normalized)
      )
    : faqItems;

  return (
    <div className={styles.container}>
      <Reveal>
        <div className={styles.header}>
          <span className={styles.kicker}>SURD · Ajuda</span>
          <h1 className={styles.title}>FAQ</h1>
        </div>
      </Reveal>

      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>
          <SearchIcon fontSize="small" />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pesquisar pergunta..."
          className={styles.searchInput}
          aria-label="Pesquisar perguntas frequentes"
        />
      </div>

      <section className={styles.faqSection}>
        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            Sem resultados para &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`${styles.questionBlock} ${isOpen ? styles.questionBlockOpen : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className={styles.questionTrigger}
                  aria-expanded={isOpen}
                >
                  <div className={styles.questionHeader}>
                    <span className={styles.questionIndex}>{item.id}</span>
                    <h2 className={styles.question}>{item.question}</h2>
                  </div>
                  <span className={styles.chevron}>+</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className={styles.answerWrap}
                    >
                      <div className={styles.answerInner}>{item.content}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
