/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Play,
  Camera
} from 'lucide-react';

const photoUrls = [
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1762252984/725879fe-afa3-4afa-a900-229030c002de_1_xoep2v.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1758547608/5b7f2119-c624-4c62-8376-f0376602f138_vsjwnv.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1758113341/54bf8aa5-d353-4d35-b37c-1f372fa96773_scrajb.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1771584321/0RYuUH2w_ez4ikj.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1771507148/sos_village_d_enfant_asie_2_typo_2_tm5qsy.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1771497214/mNA0TeCm_kki8xd.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1769780983/Gemini_Generated_Image_g04teag04teag04t_al2vbn.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1769002719/Gemini_Generated_Image_6nxf996nxf996nxf_wi53gy.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768349801/Gemini_Generated_Image_etdrmketdrmketdr_vnvvsp.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/r6S3hCrX_bhzy8s.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/rNtOwPsz_goyetl.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/OT1yLyX3_xwyhbw.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240121/tEuVVxFR_np3w3x.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240120/SGsHoFJK_nwk1yz.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768242611/ejVC2a9m_psz3qf.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765221217/Gemini_Generated_Image_jg780gjg780gjg78_mxfqhg.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765221022/Gemini_Generated_Image_5m8wr75m8wr75m8w_cjeqds.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765221201/Gemini_Generated_Image_tjzni8tjzni8tjzn_mvfgks.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765218247/Gemini_Generated_Image_g22sv1g22sv1g22s_nxemoz.png"
];

const videoUrls = [
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765217811/video-1765217931513_pxvhsh.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765217731/video-1765217222171_fbom81.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765217885/video-1765218164679_rsmmbo.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1763473515/D%C3%A9construction_Florale_Gucci_Num%C3%A9rique_1_jgjyws.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1763475695/Vid%C3%A9o_vlog_Azimuto_balade_trkdva.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1764067401/bac00848173641fd882d43dc3b970835_y4h07v.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1764067515/2fad31ace2d042629cc8332a2df397b3_w1d8vo.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765201730/46b26247d1084cb39b354fe4c9842b29_aszzay_j30lwj.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765213054/Vid%C3%A9o_de_Madame_Lysandra_Bloom_rypth7.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765213074/Vid%C3%A9o_de_Mr_Samir_Darlow_parlant_xtowgk.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765214945/video-1765215158891_gj4vwb.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765213096/Cr%C3%A9ation_Vid%C3%A9o_Escape_Game_yi4jly.mp4"
];

const homeCarouselUrls = [
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1762794207/2720348e-4fd5-44fd-a339-7233afd9fa4f_bpau0w.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772112130/Kpp0vbp5_r3lbri.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772112554/OzMiiO3q_mkdepb.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1767127109/ya7Z8TI3_iaygii.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1767126747/8YHpK93A_c1xlyq.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1767127394/kXMN69tr_iskmoq.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772111909/giJ307Jk_hcidx5.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772104661/ucGK9H1u_1_zqolbs.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772112520/grq2NVff_rcr9vi.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772112521/jnya8Go8_e6eczn.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772112521/e23iKTwc_u35aql.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1772112521/d9eRiVt6_pmcd6l.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1770044606/d54d1975-3bf2-43bf-83da-c03d78f7ab96_f0jcm2.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1770044606/4333e2ce-3ca9-43ca-9498-5149956f55a8_pzltlj.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1770044606/1e9ba31e-8c38-48c3-ab3c-26b3337a305d_ynksne.jpg"
];

const foodTruckPhotos = [
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/Gemini_Generated_Image_q6jo1oq6jo1oq6jo_z7ncrt.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240164/nObUGkmV_nwfpnc.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/OT1yLyX3_xwyhbw.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240126/UyiSo4Hj_zu5omu.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/HPDiDDx0_o5fqyx.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240164/nnLKEc9t_xcjyyc.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/qAgUMwMP_vedc1m.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240120/SGsHoFJK_nwk1yz.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/r6S3hCrX_bhzy8s.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240119/rNtOwPsz_goyetl.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/jN7eLiTg_pqls35.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/bmy7PjMu_emqt8h.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/9dByeq0p_hna756.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240121/tEuVVxFR_np3w3x.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240947/rvHsZt41_a4ivp1.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768242611/ejVC2a9m_psz3qf.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/DbOBrH6I_yo0odm.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240106/bP81hdbo_kmchkd.jpg",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1768240125/RiZIy7MI_aindma.jpg"
];

const escapeGamePhotos = [
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765218247/Gemini_Generated_Image_g22sv1g22sv1g22s_nxemoz.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765215456/Gemini_Generated_Image_6kqwa46kqwa46kqw_ynwvnq.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765215736/Gemini_Generated_Image_31i2aw31i2aw31i2_siglc1.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765215828/Gemini_Generated_Image_1ewlzj1ewlzj1ewl_uj7qih.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765216082/Gemini_Generated_Image_95akov95akov95ak_fod0js.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765216526/Gemini_Generated_Image_41ahhs41ahhs41ah_dznqh0.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765216608/Gemini_Generated_Image_puam9wpuam9wpuam_hbd2hq.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765216684/Gemini_Generated_Image_cpq9s6cpq9s6cpq9_cgqi1v.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765217003/Gemini_Generated_Image_u5nkw3u5nkw3u5nk_ddvolz.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765217162/Gemini_Generated_Image_j0tdvzj0tdvzj0td_pcqwkv.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765217288/Gemini_Generated_Image_aomalqaomalqaoma_kfcue6.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765221022/Gemini_Generated_Image_5m8wr75m8wr75m8w_cjeqds.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765221201/Gemini_Generated_Image_tjzni8tjzni8tjzn_mvfgks.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1765221217/Gemini_Generated_Image_jg780gjg780gjg78_mxfqhg.png"
];

const gucciEcoPhotos = [
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759391/carte_inviation_gucci_itkek4.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759365/55fc945a-1b86-41b8-ac70-6ac728a1be01_nf6hq1.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759471/Logo_gucci_noel_2_ajrgtd.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759533/Logo_noel_noir_cp5zai.png",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773759681/Projet_Hakaton_t9yyfy.mp4",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759570/sac_noel_gucci_ut3r5x.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759565/Sac_gucci_vbqfq3.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759557/Photo_page_d_accueil_3_nhqmhr.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759557/Photo_page_d_accueil_2_opbo4t.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759366/af2a03fd-7818-4781-bf9a-fff991613d41_ecep59.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759365/3bcbb1ca-01fb-401f-bbd6-1bbd72e84aea_zzeuji.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759366/16b53ced-f2e1-4f2e-ba3d-27a3339bebae_1_pdfw4t.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759366/63d9c2fe-1cd6-41cd-a9cb-269ce304d698_xzkomw.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759389/cd4f6d6c-f80b-4f80-8ffc-04ffb51a1f8d_rlfilt.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759433/d%C3%A9fil%C3%A9_gucci_2_xxdiah.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759437/DEFIL2_tak1ym.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759446/d%C3%A9fil%C3%A9_noel_gucci_b6uqmr.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759462/D%C3%A9fil%C3%A9_gucci_noel_yiudrl.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759555/Photo_page_d_accueil_nbwxqu.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759371/313195cb-de5d-4de5-b256-4b2532ea0f3f_xd5ckk.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759556/Photo_porte_folio_grcjwb.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759528/page_d_accueil_site_zbebw5.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759528/page_d_accueil_site_2_o3k7z5.png",
  "https://res.cloudinary.com/dokzioyu4/image/upload/v1773759527/page_d_accueil_site_3_jo1np1.png",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773759746/D%C3%A9construction_Florale_Gucci_Num%C3%A9rique_1_avxvct.mp4"
];

const escapeGameVideos = [
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765213054/Vid%C3%A9o_de_Madame_Lysandra_Bloom_rypth7.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765213074/Vid%C3%A9o_de_Mr_Samir_Darlow_parlant_xtowgk.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765214945/video-1765215158891_gj4vwb.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765217731/video-1765217222171_fbom81.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765217811/video-1765217931513_pxvhsh.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1765217885/video-1765218164679_rsmmbo.mp4"
];

const socialMediaVideos = [
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773761166/46b26247d1084cb39b354fe4c9842b29_aszzay_f48sjs.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773761300/Vid%C3%A9o_vlog_Azimuto_balade_vli3xt.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773762096/c599dc6cd0ef4e6196a739c87b2cb773_gxn0lj.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773762091/v24044gl0000d669ppfog65vcmfolojg_ushlw9.mp4",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773762096/c599dc6cd0ef4e6196a739c87b2cb773_gxn0lj.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773762338/DraftResource_1763735958.541805_atgbsl.mov",
  "https://res.cloudinary.com/dokzioyu4/video/upload/v1773761064/59cb3a74a47a40c9b0f70a3e5696ec68_ab66uc_djsl2q.mov"
];

const videoThemes = [
  {
    id: 'escape-game-video',
    title: "Création d'un escape game fictif",
    videos: escapeGameVideos
  },
  {
    id: 'social-media-video',
    title: "Création de vidéos réseaux sociaux",
    videos: socialMediaVideos
  }
];

const photoThemes = [
  {
    id: 'food-truck',
    title: "Création d'un food truck",
    photos: foodTruckPhotos
  },
  {
    id: 'escape-game',
    title: "Création d'un escape game fictif",
    photos: escapeGamePhotos
  },
  {
    id: 'gucci-eco',
    title: "Création d'un évènement éco responsable Gucci",
    photos: gucciEcoPhotos
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('accueil');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [themeIndices, setThemeIndices] = useState<Record<string, number>>({
    'food-truck': 0,
    'escape-game': 0,
    'gucci-eco': 0
  });
  const [videoThemeIndices, setVideoThemeIndices] = useState<Record<string, number>>({
    'escape-game-video': 0,
    'social-media-video': 0
  });
  const [currentHomePhotoIndex, setCurrentHomePhotoIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % photoUrls.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + photoUrls.length) % photoUrls.length);
  };

  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % videoUrls.length);
  };

  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev - 1 + videoUrls.length) % videoUrls.length);
  };

  const nextHomePhoto = () => {
    setCurrentHomePhotoIndex((prev) => (prev + 1) % homeCarouselUrls.length);
  };

  const prevHomePhoto = () => {
    setCurrentHomePhotoIndex((prev) => (prev - 1 + homeCarouselUrls.length) % homeCarouselUrls.length);
  };

  const nextThemePhoto = (themeId: string, length: number) => {
    setThemeIndices(prev => ({
      ...prev,
      [themeId]: (prev[themeId] + 1) % length
    }));
  };

  const prevThemePhoto = (themeId: string, length: number) => {
    setThemeIndices(prev => ({
      ...prev,
      [themeId]: (prev[themeId] - 1 + length) % length
    }));
  };

  const setThemePhotoIndex = (themeId: string, index: number) => {
    setThemeIndices(prev => ({
      ...prev,
      [themeId]: index
    }));
  };

  const nextVideoThemePhoto = (themeId: string, length: number) => {
    setVideoThemeIndices(prev => ({
      ...prev,
      [themeId]: (prev[themeId] + 1) % length
    }));
  };

  const prevVideoThemePhoto = (themeId: string, length: number) => {
    setVideoThemeIndices(prev => ({
      ...prev,
      [themeId]: (prev[themeId] - 1 + length) % length
    }));
  };

  const setVideoThemePhotoIndex = (themeId: string, index: number) => {
    setVideoThemeIndices(prev => ({
      ...prev,
      [themeId]: index
    }));
  };

  const navItems = [
    { label: 'Accueil', id: 'accueil' },
    { label: 'Photos', id: 'photos' },
    { label: 'Vidéos', id: 'videos' },
    { label: 'À propos de moi', id: 'a-propos' }
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'accueil':
        return (
          <motion.section 
            key="accueil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-gradient-to-br from-dominant-pink via-secondary-1 to-dominant-pink"
          >
            {/* Background Graphic */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              <img 
                src="https://res.cloudinary.com/dokzioyu4/image/upload/v1762355150/IMG_6487-removebg-preview_ecfsqq.png" 
                alt="" 
                className="w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute top-1/4 -left-20 w-72 md:w-96 h-72 md:h-96 bg-white/30 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/4 -right-20 w-72 md:w-96 h-72 md:h-96 bg-secondary-2/40 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mb-16">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs md:text-sm uppercase tracking-[0.3em] text-secondary-muted mb-6 block font-semibold"
              >
                Portfolio Créatif
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-10 leading-[1.1] text-stone-800"
              >
                Léonie <br />
                <span className="text-black">Egesipe</span>
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center"
              >
                <button 
                  onClick={() => setCurrentPage('photos')}
                  className="bg-white hover:bg-secondary-2 text-secondary-muted px-10 py-4 rounded-full transition-all duration-300 font-bold shadow-lg hover:shadow-xl active:scale-95 uppercase tracking-widest text-sm"
                >
                  Découvrez mes créations
                </button>
              </motion.div>
            </div>

            {/* Home Carousel */}
            <div className="relative z-10 w-full max-w-4xl px-6">
              <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentHomePhotoIndex}
                    src={homeCarouselUrls[currentHomePhotoIndex]}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Carousel Controls */}
                <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevHomePhoto(); }}
                    className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextHomePhoto(); }}
                    className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Counter */}
                <div className="absolute bottom-6 right-6 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-white">
                  {currentHomePhotoIndex + 1} / {homeCarouselUrls.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="mt-6 flex gap-3 overflow-x-auto pb-4 no-scrollbar justify-center">
                {homeCarouselUrls.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentHomePhotoIndex(index)}
                    className={`relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all duration-300 ${
                      currentHomePhotoIndex === index ? 'ring-2 ring-white scale-110 opacity-100' : 'opacity-40 hover:opacity-70'
                    }`}
                  >
                    <img src={url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          </motion.section>
        );
      case 'photos':
        return (
          <motion.section 
            key="photos"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative py-32 bg-gradient-to-b from-white to-secondary-1/20 min-h-screen overflow-hidden"
          >
            {/* Background Graphic */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
              <img 
                src="https://res.cloudinary.com/dokzioyu4/image/upload/v1773763416/IMG_8757_cmddwo.jpg" 
                alt="" 
                className="w-full h-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <span className="text-sm uppercase tracking-widest text-secondary-muted font-bold mb-2 block">Portfolio</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold">Mes Projets Photos</h2>
              </div>

              <div className="space-y-32">
                {photoThemes.map((theme) => {
                  const currentIndex = themeIndices[theme.id] || 0;
                  return (
                    <div key={theme.id} className="relative">
                      <div className="flex justify-between items-end mb-8">
                        <div>
                          <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary-muted">{theme.title}</h3>
                        </div>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => prevThemePhoto(theme.id, theme.photos.length)}
                            className="p-3 border border-secondary-1 rounded-full hover:bg-secondary-2 transition-colors"
                          >
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={() => nextThemePhoto(theme.id, theme.photos.length)}
                            className="p-3 border border-secondary-1 rounded-full hover:bg-secondary-2 transition-colors"
                          >
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </div>
                      </div>

                      <div 
                        className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl bg-stone-100 cursor-zoom-in group"
                        onClick={() => setSelectedMedia(theme.photos[currentIndex])}
                      >
                        <AnimatePresence mode="wait">
                          {theme.photos[currentIndex].toLowerCase().endsWith('.mp4') || theme.photos[currentIndex].toLowerCase().endsWith('.mov') ? (
                            <motion.video
                              key={currentIndex}
                              src={theme.photos[currentIndex]}
                              initial={{ opacity: 0, scale: 1.1 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.5 }}
                              className="w-full h-full object-cover"
                              muted
                              autoPlay
                              loop
                              playsInline
                            />
                          ) : (
                            <motion.img
                              key={currentIndex}
                              src={theme.photos[currentIndex]}
                              initial={{ opacity: 0, x: 100 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -100 }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          )}
                        </AnimatePresence>

                        {/* Arrows on Carousel */}
                        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              prevThemePhoto(theme.id, theme.photos.length); 
                            }}
                            className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all pointer-events-auto"
                          >
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              nextThemePhoto(theme.id, theme.photos.length); 
                            }}
                            className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all pointer-events-auto"
                          >
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </div>
                        
                        <div className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-secondary-muted">
                          {currentIndex + 1} / {theme.photos.length}
                        </div>
                      </div>

                      <div className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                        {theme.photos.map((url, index) => (
                          <button
                            key={index}
                            onClick={() => setThemePhotoIndex(theme.id, index)}
                            className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden transition-all duration-300 ${
                              currentIndex === index ? 'ring-4 ring-dominant-pink scale-105' : 'opacity-50 hover:opacity-100'
                            }`}
                          >
                            {url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.mov') ? (
                              <video src={url} className="w-full h-full object-cover" muted />
                            ) : (
                              <img src={url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        );
      case 'videos':
        return (
          <motion.section 
            key="videos"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative py-32 bg-gradient-to-tr from-secondary-1/30 via-dominant-pink to-secondary-2/20 min-h-screen overflow-hidden"
          >
            {/* Background Graphic */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
              <img 
                src="https://res.cloudinary.com/dokzioyu4/image/upload/v1773763416/IMG_8758_gnp6up.jpg" 
                alt="" 
                className="w-full h-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <span className="text-sm uppercase tracking-widest text-secondary-muted font-bold mb-2 block">Réalisations</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold">Vidéos</h2>
              </div>

              <div className="space-y-32">
                {videoThemes.map((theme) => {
                  const currentIndex = videoThemeIndices[theme.id] || 0;
                  return (
                    <div key={theme.id} className="relative">
                      <div className="flex justify-between items-end mb-8">
                        <div>
                          <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary-muted">{theme.title}</h3>
                        </div>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => prevVideoThemePhoto(theme.id, theme.videos.length)}
                            className="p-3 border border-secondary-1 rounded-full hover:bg-secondary-2 transition-colors"
                          >
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={() => nextVideoThemePhoto(theme.id, theme.videos.length)}
                            className="p-3 border border-secondary-1 rounded-full hover:bg-secondary-2 transition-colors"
                          >
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </div>
                      </div>

                      <div 
                        className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-stone-900 group cursor-pointer" 
                        onClick={() => setSelectedMedia(theme.videos[currentIndex])}
                      >
                        <AnimatePresence mode="wait">
                          <motion.video
                            key={currentIndex}
                            src={theme.videos[currentIndex]}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5 }}
                            className="w-full h-full object-cover"
                            muted
                            autoPlay
                            loop
                            playsInline
                          />
                        </AnimatePresence>
                        
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-dominant-pink group-hover:text-white transition-all duration-300">
                            <Play className="w-8 h-8 fill-current" />
                          </div>
                        </div>

                        {/* Arrows on Carousel */}
                        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              prevVideoThemePhoto(theme.id, theme.videos.length); 
                            }}
                            className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all pointer-events-auto"
                          >
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              nextVideoThemePhoto(theme.id, theme.videos.length); 
                            }}
                            className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all pointer-events-auto"
                          >
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </div>

                        <div className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-secondary-muted">
                          {currentIndex + 1} / {theme.videos.length}
                        </div>
                      </div>

                      <div className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                        {theme.videos.map((url, index) => (
                          <button
                            key={index}
                            onClick={() => setVideoThemePhotoIndex(theme.id, index)}
                            className={`relative flex-shrink-0 w-40 aspect-video rounded-xl overflow-hidden transition-all duration-300 ${
                              currentIndex === index ? 'ring-4 ring-dominant-pink scale-105' : 'opacity-50 hover:opacity-100'
                            }`}
                          >
                            <video src={url} className="w-full h-full object-cover" muted />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <Play className="w-4 h-4 text-white fill-current" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        );
      case 'a-propos':
        return (
          <motion.section 
            key="a-propos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="relative py-32 min-h-screen overflow-hidden bg-gradient-to-bl from-white via-secondary-1/10 to-white"
          >
            {/* Background Graphic */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img 
                src="https://res.cloudinary.com/dokzioyu4/image/upload/v1762353936/fond_portefolio_2_llougi.png" 
                alt="" 
                className="w-full h-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://res.cloudinary.com/dokzioyu4/image/upload/v1762252984/725879fe-afa3-4afa-a900-229030c002de_1_xoep2v.png" 
                    alt="Portrait Léonie" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary-2 rounded-2xl -z-10" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">À propos de <span className="text-secondary-muted italic">moi</span></h2>
                <div className="space-y-6 text-stone-600 leading-relaxed font-sans">
                  <p>
                    Je suis étudiante en Bachelor 3 avec une spécialisation en chef de projet digital, et je réalise mon alternance chez Cyril Garnier Consulting sur un projet concret : développer <strong>Alkymya</strong>, une marque qui propose des ateliers IA pour les entreprises et/ou les écoles.
                  </p>
                  <p>
                    Dans cette alternance, j’ai un rôle majeur car l’équipe est volontairement réduite : nous sommes deux. Cette configuration me pousse à être autonome, à prioriser vite, et à livrer des résultats. Je travaille sur toute la chaîne : de l’idée à l’exécution, du support de communication à la vente, jusqu’à la mise en ligne des solutions.
                  </p>
                  
                  <div>
                    <p className="font-bold text-stone-800 mb-3 uppercase tracking-wider text-sm">Mes missions couvrent :</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Marketing & contenu :</strong> création de contenus pour les réseaux sociaux, cohérence éditoriale, rythme de publication</li>
                      <li><strong>Commercial :</strong> création de propositions commerciales (propales) pour présenter clairement la valeur des ateliers IA</li>
                      <li><strong>Ateliers :</strong> organisation, préparation, co-animation, amélioration continue via retours et comptes rendus</li>
                      <li><strong>Web & e-commerce :</strong> création de sites pour les entreprises démarchées et responsabilité complète de nos canaux de vente (Shopify + TikTok Shop), incluant la mise en ligne des produits</li>
                    </ul>
                  </div>

                  <p>
                    Au quotidien, j’utilise l’IA comme un accélérateur (recherche, structuration, aide à la production, tests d’agents). L’IA nous fait gagner du temps, mais notre exigence reste la même : la stratégie, le choix final et la qualité restent humains. J’ai l’habitude de travailler avec <strong>Genspark, Gemini, Perplexity, Google AI Studio, Reve AI, NotebookLM</strong>, tout en m’appuyant sur des outils indispensables à la production et au déploiement comme <strong>Cloudinary, GitHub et Netlify</strong>.
                  </p>
                </div>
                
                <div className="flex gap-4 mt-10">
                  <a href="#" className="p-3 bg-white rounded-full border border-secondary-1 hover:bg-dominant-pink hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 bg-white rounded-full border border-secondary-1 hover:bg-dominant-pink hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="mailto:hello@leonie.com" className="p-3 bg-white rounded-full border border-secondary-1 hover:bg-dominant-pink hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-dominant-pink selection:bg-accent-pink/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-dominant-pink/80 backdrop-blur-md border-b border-secondary-1/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.button 
            onClick={() => setCurrentPage('accueil')}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-display font-bold tracking-tight"
          >
            LÉONIE EGESIPE<span className="text-secondary-muted">.</span>
          </motion.button>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-xs font-semibold uppercase tracking-widest">
            {navItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => setCurrentPage(item.id)}
                className={`transition-colors relative ${
                  currentPage === item.id ? 'text-secondary-muted' : 'hover:text-secondary-muted'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary-muted"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dominant-pink pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-2xl font-display font-semibold">
              {navItems.map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`border-b border-secondary-1/20 pb-2 text-left ${
                    currentPage === item.id ? 'text-secondary-muted' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative pt-0">
        {/* Global Bottom Right Graphic */}
        <div className="fixed bottom-0 right-0 w-24 md:w-32 z-10 pointer-events-none opacity-60">
          <img 
            src="https://res.cloudinary.com/dokzioyu4/image/upload/v1762515702/Edit_this_image_by_replacing_the_text_just_peachy-1762515228918-removebg-preview_fvwmge.png" 
            alt="" 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
          />
        </div>

        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedMedia(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-secondary-2 transition-colors z-10"
              onClick={() => setSelectedMedia(null)}
            >
              <X className="w-10 h-10" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-7xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.toLowerCase().endsWith('.mp4') || selectedMedia.toLowerCase().endsWith('.mov') ? (
                <video 
                  src={selectedMedia} 
                  className="max-w-full max-h-full rounded-lg shadow-2xl" 
                  controls 
                  autoPlay
                />
              ) : (
                <img 
                  src={selectedMedia} 
                  alt="" 
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setActiveVideo(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setActiveVideo(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video 
                src={activeVideo}
                className="w-full h-full"
                controls
                autoPlay
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 border-t border-secondary-1/20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-display font-bold">
            LÉONIE EGESIPE<span className="text-secondary-muted">.</span>
          </div>
          <p className="text-sm text-stone-400 font-sans">© 2024 Léonie Egesipe. Tous droits réservés.</p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
            <button onClick={() => setCurrentPage('accueil')} className="hover:text-secondary-muted transition-colors">Accueil</button>
            <button onClick={() => setCurrentPage('photos')} className="hover:text-secondary-muted transition-colors">Photos</button>
            <button onClick={() => setCurrentPage('videos')} className="hover:text-secondary-muted transition-colors">Vidéos</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
