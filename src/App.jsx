import React, { useState, useEffect, useCallback, useRef } from 'react';
import './App.css';

const TeamFlag = ({ code, teamName }) => {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  
  const codeMap = {
    'MEX': 'mx', 'RSA': 'za', 'KOR': 'kr', 'CZE': 'cz',
    'CAN': 'ca', 'BIH': 'ba', 'QAT': 'qa', 'SUI': 'ch',
    'BRA': 'br', 'MAR': 'ma', 'HAI': 'ht', 'SCO': 'gb-sct',
    'USA': 'us', 'PAR': 'py', 'AUS': 'au', 'TUR': 'tr',
    'GER': 'de', 'CUW': 'cw', 'CIV': 'ci', 'ECU': 'ec',
    'NED': 'nl', 'JPN': 'jp', 'SWE': 'se', 'TUN': 'tn',
    'BEL': 'be', 'EGY': 'eg', 'IRN': 'ir', 'NZL': 'nz',
    'ESP': 'es', 'CPV': 'cv', 'KSA': 'sa', 'URU': 'uy',
    'FRA': 'fr', 'SEN': 'sn', 'IRQ': 'iq', 'NOR': 'no',
    'ARG': 'ar', 'ALG': 'dz', 'AUT': 'at', 'JOR': 'jo',
    'POR': 'pt', 'COD': 'cd', 'UZB': 'uz', 'COL': 'co',
    'ENG': 'gb-eng', 'CRO': 'hr', 'GHA': 'gh', 'PAN': 'pa'
  };

  const flagCode = codeMap[code];
  
  const flagUrls = [
    `https://flagcdn.com/w320/${flagCode}.png`,
    `https://flagcdn.com/h240/${flagCode}.png`,
    `https://www.countryflags.io/${flagCode}/flat/64.png`,
    `https://flagcdn.com/w160/${flagCode}.png`
  ];

  const [currentUrlIndex, setCurrentUrlIndex] = useState(0);

  const getGradient = (name) => {
    const gradients = {
      'México': 'linear-gradient(135deg, #006847 0%, #ffffff 50%, #ce1126 100%)',
      'Sudáfrica': 'linear-gradient(135deg, #007749 0%, #ffb612 33%, #000000 66%, #de3831 100%)',
      'Corea del Sur': 'linear-gradient(135deg, #ffffff 0%, #cd2e3a 50%, #0047a0 100%)',
      'Chequia': 'linear-gradient(135deg, #ffffff 0%, #d7141a 50%, #11457e 100%)',
      'República Checa': 'linear-gradient(135deg, #ffffff 0%, #d7141a 50%, #11457e 100%)',
      'Canadá': 'linear-gradient(135deg, #ff0000 0%, #ffffff 50%, #ff0000 100%)',
      'Bosnia y Herzegovina': 'linear-gradient(135deg, #002f6c 0%, #fecb00 50%, #002f6c 100%)',
      'Catar': 'linear-gradient(135deg, #8a1538 0%, #ffffff 100%)',
      'Qatar': 'linear-gradient(135deg, #8a1538 0%, #ffffff 100%)',
      'Suiza': 'linear-gradient(135deg, #da291c 0%, #ffffff 50%, #da291c 100%)',
      'Brasil': 'linear-gradient(135deg, #009c3b 0%, #ffdf00 50%, #002776 100%)',
      'Marruecos': 'linear-gradient(135deg, #c1272d 0%, #006233 100%)',
      'Haití': 'linear-gradient(135deg, #00209f 0%, #d21034 100%)',
      'Escocia': 'linear-gradient(135deg, #0065bd 0%, #ffffff 50%, #0065bd 100%)',
      'Estados Unidos': 'linear-gradient(135deg, #3c3b6e 0%, #b22234 50%, #ffffff 100%)',
      'Paraguay': 'linear-gradient(135deg, #d52b1e 0%, #ffffff 50%, #0038a8 100%)',
      'Australia': 'linear-gradient(135deg, #00008b 0%, #ffffff 50%, #ff0000 100%)',
      'Turquía': 'linear-gradient(135deg, #e30a17 0%, #ffffff 50%, #e30a17 100%)',
      'Alemania': 'linear-gradient(135deg, #000000 0%, #dd0000 50%, #ffce00 100%)',
      'Curazao': 'linear-gradient(135deg, #002b7f 0%, #f9e814 50%, #002b7f 100%)',
      'Costa de Marfil': 'linear-gradient(135deg, #f77f00 0%, #ffffff 50%, #009e60 100%)',
      'Ecuador': 'linear-gradient(135deg, #ffd100 0%, #0033a0 50%, #da020e 100%)',
      'Países Bajos': 'linear-gradient(135deg, #f03b2b 0%, #ffffff 50%, #1f4c9e 100%)',
      'Japón': 'linear-gradient(135deg, #ffffff 0%, #bc002d 50%, #ffffff 100%)',
      'Suecia': 'linear-gradient(135deg, #006aa7 0%, #fecc00 50%, #006aa7 100%)',
      'Túnez': 'linear-gradient(135deg, #e70013 0%, #ffffff 50%, #e70013 100%)',
      'Bélgica': 'linear-gradient(135deg, #000000 0%, #fdda24 50%, #ef3340 100%)',
      'Egipto': 'linear-gradient(135deg, #ce1126 0%, #ffffff 50%, #000000 100%)',
      'Irán': 'linear-gradient(135deg, #239f40 0%, #ffffff 50%, #da0000 100%)',
      'Nueva Zelanda': 'linear-gradient(135deg, #00247d 0%, #ffffff 50%, #cc142b 100%)',
      'España': 'linear-gradient(135deg, #c60b1e 0%, #ffc400 50%, #c60b1e 100%)',
      'Cabo Verde': 'linear-gradient(135deg, #003893 0%, #ffffff 50%, #ce1126 100%)',
      'Arabia Saudita': 'linear-gradient(135deg, #006c35 0%, #ffffff 100%)',
      'Uruguay': 'linear-gradient(135deg, #0038a8 0%, #ffffff 50%, #0038a8 100%)',
      'Francia': 'linear-gradient(135deg, #002395 0%, #ffffff 50%, #ed2939 100%)',
      'Senegal': 'linear-gradient(135deg, #00853f 0%, #fdef42 50%, #e31b23 100%)',
      'Irak': 'linear-gradient(135deg, #ce1126 0%, #ffffff 50%, #000000 100%)',
      'Noruega': 'linear-gradient(135deg, #ef2b2d 0%, #ffffff 50%, #002868 100%)',
      'Argentina': 'linear-gradient(135deg, #75aadb 0%, #ffffff 50%, #75aadb 100%)',
      'Argelia': 'linear-gradient(135deg, #006233 0%, #ffffff 50%, #d21034 100%)',
      'Austria': 'linear-gradient(135deg, #ed2939 0%, #ffffff 50%, #ed2939 100%)',
      'Jordania': 'linear-gradient(135deg, #000000 0%, #ffffff 33%, #007a3d 66%, #ce1126 100%)',
      'Portugal': 'linear-gradient(135deg, #006600 0%, #ff0000 100%)',
      'RD Congo': 'linear-gradient(135deg, #007fff 0%, #fae600 33%, #ce1126 66%, #007fff 100%)',
      'Uzbekistán': 'linear-gradient(135deg, #1eb53a 0%, #ffffff 50%, #0099b5 100%)',
      'Colombia': 'linear-gradient(135deg, #fcd116 0%, #003893 50%, #ce1126 100%)',
      'Inglaterra': 'linear-gradient(135deg, #ffffff 0%, #cf142b 100%)',
      'Croacia': 'linear-gradient(135deg, #ff0000 0%, #ffffff 50%, #171796 100%)',
      'Ghana': 'linear-gradient(135deg, #ce1126 0%, #fcd116 50%, #006b3f 100%)',
      'Panamá': 'linear-gradient(135deg, #ffffff 0%, #005293 50%, #d21034 100%)'
    };
    return gradients[name] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  };

  if (error || !flagCode) {
    return (
      <div 
        className="team-flag-wrapper"
        style={{ background: getGradient(teamName) }}
        title={teamName}
      />
    );
  }

  return (
    <div className="team-flag-wrapper">
      <img 
        key={currentUrlIndex}
        src={flagUrls[currentUrlIndex]}
        alt=""
        className="team-flag"
        onError={() => {
          if (currentUrlIndex < flagUrls.length - 1) {
            setCurrentUrlIndex(currentUrlIndex + 1);
          } else {
            setError(true);
          }
        }}
        onLoad={() => setLoaded(true)}
        loading="lazy"
        style={{ 
          opacity: loaded ? 1 : 0, 
          transition: 'opacity 0.3s',
          imageRendering: 'crisp-edges',
          WebkitFontSmoothing: 'antialiased'
        }}
      />
    </div>
  );
};

const AnimatedBackground = () => (
  <div className="background-container" aria-hidden="true">
    <div className="stars"></div>
    <div className="stars-fast"></div>
    <div className="stars-medium"></div>
    <div className="shooting-star shooting-star-1"></div>
    <div className="shooting-star shooting-star-2"></div>
    <div className="shooting-star shooting-star-3"></div>
    <div className="shooting-star shooting-star-4"></div>
    <div className="floating-particles">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="particle"></div>
      ))}
    </div>
    <div className="aurora-left"></div>
    <div className="aurora-right"></div>
    <div className="light-pulse light-pulse-1"></div>
    <div className="light-pulse light-pulse-2"></div>
    <div className="light-pulse light-pulse-3"></div>
    <div className="center-image"></div>
    <div className="cosmic-dust"></div>
  </div>
);

const MusicControl = ({ isPlaying, volume, onToggle, onVolumeChange }) => {
  return (
    <div className="music-control">
      <button 
        className={`music-btn ${isPlaying ? 'playing' : ''}`}
        onClick={onToggle}
        title={isPlaying ? 'Pausar música' : 'Reproducir música'}
      >
        {isPlaying ? (
          <svg className="music-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
        ) : (
          <svg className="music-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
          </svg>
        )}
        <span className="music-text">{isPlaying ? 'Sonido ON' : 'Sonido OFF'}</span>
      </button>
      
      {isPlaying && (
        <div className="volume-control">
          <svg className="volume-icon" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
          <input
            type="range"
            min="0"
            max="100"
            value={volume * 100}
            onChange={(e) => onVolumeChange(parseInt(e.target.value) / 100)}
            className="volume-slider"
          />
          <span className="volume-value">{Math.round(volume * 100)}%</span>
        </div>
      )}
    </div>
  );
};

const getCountryCode = (teamName) => {
  const codes = {
    'México': 'MEX', 'Sudáfrica': 'RSA', 'Corea del Sur': 'KOR', 'Chequia': 'CZE', 'República Checa': 'CZE',
    'Canadá': 'CAN', 'Bosnia y Herzegovina': 'BIH', 'Catar': 'QAT', 'Qatar': 'QAT', 'Suiza': 'SUI',
    'Brasil': 'BRA', 'Marruecos': 'MAR', 'Haití': 'HAI', 'Escocia': 'SCO',
    'Estados Unidos': 'USA', 'Paraguay': 'PAR', 'Australia': 'AUS', 'Turquía': 'TUR',
    'Alemania': 'GER', 'Curazao': 'CUW', 'Costa de Marfil': 'CIV', 'Ecuador': 'ECU',
    'Países Bajos': 'NED', 'Japón': 'JPN', 'Suecia': 'SWE', 'Túnez': 'TUN',
    'Bélgica': 'BEL', 'Egipto': 'EGY', 'Irán': 'IRN', 'Nueva Zelanda': 'NZL',
    'España': 'ESP', 'Cabo Verde': 'CPV', 'Arabia Saudita': 'KSA', 'Uruguay': 'URU',
    'Francia': 'FRA', 'Senegal': 'SEN', 'Irak': 'IRQ', 'Noruega': 'NOR',
    'Argentina': 'ARG', 'Argelia': 'ALG', 'Austria': 'AUT', 'Jordania': 'JOR',
    'Portugal': 'POR', 'RD Congo': 'COD', 'Uzbekistán': 'UZB', 'Colombia': 'COL',
    'Inglaterra': 'ENG', 'Croacia': 'CRO', 'Ghana': 'GHA', 'Panamá': 'PAN'
  };
  return codes[teamName] || 'XX';
};

// Fixture REAL basado en los datos proporcionados
// Hoy: 16 de junio 2026
// Irak vs Noruega (en vivo) → pasado a PRÓXIMO para predecir
const generateCompleteFixture = () => {
  return [
    // === 11/6 - FINALIZADOS ===
    { id: 1, group: 'Grupo A', homeTeam: { name: 'México', code: 'MEX' }, awayTeam: { name: 'Sudáfrica', code: 'RSA' }, score: { fullTime: { home: 2, away: 0 } }, status: 'FINISHED', utcDate: '2026-06-11T20:35:00Z', venue: 'Estadio Azteca, Ciudad de México' },
    { id: 2, group: 'Grupo A', homeTeam: { name: 'Corea del Sur', code: 'KOR' }, awayTeam: { name: 'Chequia', code: 'CZE' }, score: { fullTime: { home: 2, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-11T20:32:00Z', venue: 'AT&T Stadium, Dallas' },
    
    // === 12/6 - FINALIZADOS ===
    { id: 3, group: 'Grupo B', homeTeam: { name: 'Canadá', code: 'CAN' }, awayTeam: { name: 'Bosnia y Herzegovina', code: 'BIH' }, score: { fullTime: { home: 1, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-12T12:52:00Z', venue: 'BC Place, Vancouver' },
    { id: 4, group: 'Grupo D', homeTeam: { name: 'Estados Unidos', code: 'USA' }, awayTeam: { name: 'Paraguay', code: 'PAR' }, score: { fullTime: { home: 4, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-12T12:05:00Z', venue: 'SoFi Stadium, Los Ángeles' },
    
    // === 13/6 - FINALIZADOS ===
    { id: 5, group: 'Grupo B', homeTeam: { name: 'Catar', code: 'QAT' }, awayTeam: { name: 'Suiza', code: 'SUI' }, score: { fullTime: { home: 1, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-13T20:32:00Z', venue: 'Hard Rock Stadium, Miami' },
    { id: 6, group: 'Grupo C', homeTeam: { name: 'Brasil', code: 'BRA' }, awayTeam: { name: 'Marruecos', code: 'MAR' }, score: { fullTime: { home: 1, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-13T18:40:00Z', venue: 'MetLife Stadium, Nueva Jersey' },
    { id: 7, group: 'Grupo C', homeTeam: { name: 'Haití', code: 'HAI' }, awayTeam: { name: 'Escocia', code: 'SCO' }, score: { fullTime: { home: 0, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-13T16:52:00Z', venue: 'Rose Bowl, Pasadena' },
    
    // === 14/6 - FINALIZADOS ===
    { id: 8, group: 'Grupo D', homeTeam: { name: 'Australia', code: 'AUS' }, awayTeam: { name: 'Turquía', code: 'TUR' }, score: { fullTime: { home: 2, away: 0 } }, status: 'FINISHED', utcDate: '2026-06-14T19:26:00Z', venue: 'Lumen Field, Seattle' },
    { id: 9, group: 'Grupo E', homeTeam: { name: 'Alemania', code: 'GER' }, awayTeam: { name: 'Curazao', code: 'CUW' }, score: { fullTime: { home: 7, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-14T20:58:00Z', venue: 'Estadio BBVA, Monterrey' },
    { id: 10, group: 'Grupo F', homeTeam: { name: 'Países Bajos', code: 'NED' }, awayTeam: { name: 'Japón', code: 'JPN' }, score: { fullTime: { home: 2, away: 2 } }, status: 'FINISHED', utcDate: '2026-06-14T09:29:00Z', venue: 'Lincoln Financial Field, Filadelfia' },
    { id: 11, group: 'Grupo E', homeTeam: { name: 'Costa de Marfil', code: 'CIV' }, awayTeam: { name: 'Ecuador', code: 'ECU' }, score: { fullTime: { home: 1, away: 0 } }, status: 'FINISHED', utcDate: '2026-06-14T21:56:00Z', venue: 'NRG Stadium, Houston' },
    { id: 12, group: 'Grupo F', homeTeam: { name: 'Suecia', code: 'SWE' }, awayTeam: { name: 'Túnez', code: 'TUN' }, score: { fullTime: { home: 5, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-14T22:31:00Z', venue: 'Gillette Stadium, Boston' },
    
    // === 15/6 - FINALIZADOS ===
    { id: 13, group: 'Grupo H', homeTeam: { name: 'España', code: 'ESP' }, awayTeam: { name: 'Cabo Verde', code: 'CPV' }, score: { fullTime: { home: 0, away: 0 } }, status: 'FINISHED', utcDate: '2026-06-15T17:48:00Z', venue: 'Estadio Akron, Guadalajara' },
    { id: 14, group: 'Grupo G', homeTeam: { name: 'Bélgica', code: 'BEL' }, awayTeam: { name: 'Egipto', code: 'EGY' }, score: { fullTime: { home: 1, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-15T22:14:00Z', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 15, group: 'Grupo H', homeTeam: { name: 'Arabia Saudita', code: 'KSA' }, awayTeam: { name: 'Uruguay', code: 'URU' }, score: { fullTime: { home: 1, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-15T21:25:00Z', venue: 'BMO Field, Toronto' },
    { id: 16, group: 'Grupo G', homeTeam: { name: 'Irán', code: 'IRN' }, awayTeam: { name: 'Nueva Zelanda', code: 'NZL' }, score: { fullTime: { home: 2, away: 2 } }, status: 'FINISHED', utcDate: '2026-06-15T21:26:00Z', venue: 'GEHA Field, Kansas City' },
    
    // === 16/6 (HOY) - FINALIZADOS ===
    { id: 17, group: 'Grupo I', homeTeam: { name: 'Francia', code: 'FRA' }, awayTeam: { name: 'Senegal', code: 'SEN' }, score: { fullTime: { home: 3, away: 1 } }, status: 'FINISHED', utcDate: '2026-06-16T23:05:00Z', venue: 'MetLife Stadium, Nueva Jersey' },
    
    // === 16/6 (HOY) - PRÓXIMOS (para predecir) ===
    // Irak vs Noruega estaba "en vivo" → lo pasamos a PRÓXIMO
    { id: 18, group: 'Grupo I', homeTeam: { name: 'Irak', code: 'IRQ' }, awayTeam: { name: 'Noruega', code: 'NOR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-17T02:00:00Z', venue: 'GEHA Field, Kansas City' },
    { id: 19, group: 'Grupo J', homeTeam: { name: 'Argentina', code: 'ARG' }, awayTeam: { name: 'Argelia', code: 'ALG' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-17T04:00:00Z', venue: 'AT&T Stadium, Dallas' },
    
    // === 17/6 (MAÑANA) - PRÓXIMOS ===
    { id: 20, group: 'Grupo J', homeTeam: { name: 'Austria', code: 'AUT' }, awayTeam: { name: 'Jordania', code: 'JOR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-17T07:00:00Z', venue: 'Hard Rock Stadium, Miami' },
    { id: 21, group: 'Grupo K', homeTeam: { name: 'Portugal', code: 'POR' }, awayTeam: { name: 'RD Congo', code: 'COD' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-17T20:00:00Z', venue: 'Estadio Azteca, Ciudad de México' },
    { id: 22, group: 'Grupo L', homeTeam: { name: 'Inglaterra', code: 'ENG' }, awayTeam: { name: 'Croacia', code: 'CRO' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-17T23:00:00Z', venue: 'SoFi Stadium, Los Ángeles' },
    { id: 23, group: 'Grupo L', homeTeam: { name: 'Ghana', code: 'GHA' }, awayTeam: { name: 'Panamá', code: 'PAN' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-18T02:00:00Z', venue: 'Lincoln Financial Field, Filadelfia' },
    { id: 24, group: 'Grupo K', homeTeam: { name: 'Uzbekistán', code: 'UZB' }, awayTeam: { name: 'Colombia', code: 'COL' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-18T05:00:00Z', venue: 'Lumen Field, Seattle' },
    
    // === 18/6 - PRÓXIMOS ===
    { id: 25, group: 'Grupo A', homeTeam: { name: 'Chequia', code: 'CZE' }, awayTeam: { name: 'Sudáfrica', code: 'RSA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-18T19:00:00Z', venue: 'AT&T Stadium, Dallas' },
    { id: 26, group: 'Grupo B', homeTeam: { name: 'Suiza', code: 'SUI' }, awayTeam: { name: 'Bosnia y Herzegovina', code: 'BIH' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-18T22:00:00Z', venue: 'BC Place, Vancouver' },
    { id: 27, group: 'Grupo B', homeTeam: { name: 'Canadá', code: 'CAN' }, awayTeam: { name: 'Catar', code: 'QAT' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-19T01:00:00Z', venue: 'Hard Rock Stadium, Miami' },
    { id: 28, group: 'Grupo A', homeTeam: { name: 'México', code: 'MEX' }, awayTeam: { name: 'Corea del Sur', code: 'KOR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-19T04:00:00Z', venue: 'Estadio Azteca, Ciudad de México' },
    
    // === 19/6 - PRÓXIMOS ===
    { id: 29, group: 'Grupo D', homeTeam: { name: 'Estados Unidos', code: 'USA' }, awayTeam: { name: 'Australia', code: 'AUS' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-19T22:00:00Z', venue: 'SoFi Stadium, Los Ángeles' },
    { id: 30, group: 'Grupo C', homeTeam: { name: 'Escocia', code: 'SCO' }, awayTeam: { name: 'Marruecos', code: 'MAR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-20T01:00:00Z', venue: 'Rose Bowl, Pasadena' },
    { id: 31, group: 'Grupo C', homeTeam: { name: 'Brasil', code: 'BRA' }, awayTeam: { name: 'Haití', code: 'HAI' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-20T03:30:00Z', venue: 'MetLife Stadium, Nueva Jersey' },
    
    // === 20/6 - PRÓXIMOS ===
    { id: 32, group: 'Grupo D', homeTeam: { name: 'Turquía', code: 'TUR' }, awayTeam: { name: 'Paraguay', code: 'PAR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-20T06:00:00Z', venue: 'Lumen Field, Seattle' },
    { id: 33, group: 'Grupo F', homeTeam: { name: 'Países Bajos', code: 'NED' }, awayTeam: { name: 'Suecia', code: 'SWE' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-20T20:00:00Z', venue: 'Lincoln Financial Field, Filadelfia' },
    { id: 34, group: 'Grupo E', homeTeam: { name: 'Alemania', code: 'GER' }, awayTeam: { name: 'Costa de Marfil', code: 'CIV' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-20T23:00:00Z', venue: 'Estadio BBVA, Monterrey' },
    { id: 35, group: 'Grupo E', homeTeam: { name: 'Ecuador', code: 'ECU' }, awayTeam: { name: 'Curazao', code: 'CUW' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-21T03:00:00Z', venue: 'NRG Stadium, Houston' },
    
    // === 21/6 - PRÓXIMOS ===
    { id: 36, group: 'Grupo F', homeTeam: { name: 'Túnez', code: 'TUN' }, awayTeam: { name: 'Japón', code: 'JPN' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-21T07:00:00Z', venue: 'Gillette Stadium, Boston' },
    { id: 37, group: 'Grupo H', homeTeam: { name: 'España', code: 'ESP' }, awayTeam: { name: 'Arabia Saudita', code: 'KSA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-21T19:00:00Z', venue: 'Estadio Akron, Guadalajara' },
    { id: 38, group: 'Grupo G', homeTeam: { name: 'Bélgica', code: 'BEL' }, awayTeam: { name: 'Irán', code: 'IRN' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-21T22:00:00Z', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 39, group: 'Grupo H', homeTeam: { name: 'Uruguay', code: 'URU' }, awayTeam: { name: 'Cabo Verde', code: 'CPV' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-22T01:00:00Z', venue: 'BMO Field, Toronto' },
    { id: 40, group: 'Grupo G', homeTeam: { name: 'Nueva Zelanda', code: 'NZL' }, awayTeam: { name: 'Egipto', code: 'EGY' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-22T04:00:00Z', venue: 'GEHA Field, Kansas City' },
    
    // === 22/6 - PRÓXIMOS ===
    { id: 41, group: 'Grupo J', homeTeam: { name: 'Argentina', code: 'ARG' }, awayTeam: { name: 'Austria', code: 'AUT' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-22T20:00:00Z', venue: 'AT&T Stadium, Dallas' },
    { id: 42, group: 'Grupo I', homeTeam: { name: 'Francia', code: 'FRA' }, awayTeam: { name: 'Irak', code: 'IRQ' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-23T00:00:00Z', venue: 'MetLife Stadium, Nueva Jersey' },
    { id: 43, group: 'Grupo I', homeTeam: { name: 'Noruega', code: 'NOR' }, awayTeam: { name: 'Senegal', code: 'SEN' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-23T03:00:00Z', venue: 'Lumen Field, Seattle' },
    
    // === 23/6 - PRÓXIMOS ===
    { id: 44, group: 'Grupo J', homeTeam: { name: 'Jordania', code: 'JOR' }, awayTeam: { name: 'Argelia', code: 'ALG' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-23T06:00:00Z', venue: 'Hard Rock Stadium, Miami' },
    { id: 45, group: 'Grupo K', homeTeam: { name: 'Portugal', code: 'POR' }, awayTeam: { name: 'Uzbekistán', code: 'UZB' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-23T20:00:00Z', venue: 'Estadio Azteca, Ciudad de México' },
    { id: 46, group: 'Grupo L', homeTeam: { name: 'Inglaterra', code: 'ENG' }, awayTeam: { name: 'Ghana', code: 'GHA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-23T23:00:00Z', venue: 'SoFi Stadium, Los Ángeles' },
    { id: 47, group: 'Grupo L', homeTeam: { name: 'Panamá', code: 'PAN' }, awayTeam: { name: 'Croacia', code: 'CRO' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-24T02:00:00Z', venue: 'Lincoln Financial Field, Filadelfia' },
    { id: 48, group: 'Grupo K', homeTeam: { name: 'Colombia', code: 'COL' }, awayTeam: { name: 'RD Congo', code: 'COD' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-24T05:00:00Z', venue: 'NRG Stadium, Houston' },
    
    // === 24/6 - PRÓXIMOS ===
    { id: 49, group: 'Grupo B', homeTeam: { name: 'Suiza', code: 'SUI' }, awayTeam: { name: 'Canadá', code: 'CAN' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-24T22:00:00Z', venue: 'BC Place, Vancouver' },
    { id: 50, group: 'Grupo B', homeTeam: { name: 'Bosnia y Herzegovina', code: 'BIH' }, awayTeam: { name: 'Catar', code: 'QAT' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-24T22:00:00Z', venue: 'Hard Rock Stadium, Miami' },
    { id: 51, group: 'Grupo C', homeTeam: { name: 'Marruecos', code: 'MAR' }, awayTeam: { name: 'Haití', code: 'HAI' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-25T01:00:00Z', venue: 'Rose Bowl, Pasadena' },
    { id: 52, group: 'Grupo C', homeTeam: { name: 'Escocia', code: 'SCO' }, awayTeam: { name: 'Brasil', code: 'BRA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-25T01:00:00Z', venue: 'MetLife Stadium, Nueva Jersey' },
    { id: 53, group: 'Grupo A', homeTeam: { name: 'Sudáfrica', code: 'RSA' }, awayTeam: { name: 'Corea del Sur', code: 'KOR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-25T04:00:00Z', venue: 'AT&T Stadium, Dallas' },
    { id: 54, group: 'Grupo A', homeTeam: { name: 'Chequia', code: 'CZE' }, awayTeam: { name: 'México', code: 'MEX' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-25T04:00:00Z', venue: 'Estadio Azteca, Ciudad de México' },
    
    // === 25/6 - PRÓXIMOS ===
    { id: 55, group: 'Grupo E', homeTeam: { name: 'Curazao', code: 'CUW' }, awayTeam: { name: 'Costa de Marfil', code: 'CIV' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-25T23:00:00Z', venue: 'NRG Stadium, Houston' },
    { id: 56, group: 'Grupo E', homeTeam: { name: 'Ecuador', code: 'ECU' }, awayTeam: { name: 'Alemania', code: 'GER' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-25T23:00:00Z', venue: 'Estadio BBVA, Monterrey' },
    { id: 57, group: 'Grupo F', homeTeam: { name: 'Túnez', code: 'TUN' }, awayTeam: { name: 'Países Bajos', code: 'NED' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-26T02:00:00Z', venue: 'Lincoln Financial Field, Filadelfia' },
    { id: 58, group: 'Grupo F', homeTeam: { name: 'Japón', code: 'JPN' }, awayTeam: { name: 'Suecia', code: 'SWE' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-26T02:00:00Z', venue: 'Gillette Stadium, Boston' },
    { id: 59, group: 'Grupo D', homeTeam: { name: 'Turquía', code: 'TUR' }, awayTeam: { name: 'Estados Unidos', code: 'USA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-26T05:00:00Z', venue: 'Lumen Field, Seattle' },
    { id: 60, group: 'Grupo D', homeTeam: { name: 'Paraguay', code: 'PAR' }, awayTeam: { name: 'Australia', code: 'AUS' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-26T05:00:00Z', venue: 'SoFi Stadium, Los Ángeles' },
    
    // === 26/6 - PRÓXIMOS ===
    { id: 61, group: 'Grupo I', homeTeam: { name: 'Noruega', code: 'NOR' }, awayTeam: { name: 'Francia', code: 'FRA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-26T22:00:00Z', venue: 'Lumen Field, Seattle' },
    { id: 62, group: 'Grupo I', homeTeam: { name: 'Senegal', code: 'SEN' }, awayTeam: { name: 'Irak', code: 'IRQ' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-26T22:00:00Z', venue: 'MetLife Stadium, Nueva Jersey' },
    { id: 63, group: 'Grupo H', homeTeam: { name: 'Cabo Verde', code: 'CPV' }, awayTeam: { name: 'Arabia Saudita', code: 'KSA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-27T03:00:00Z', venue: 'Estadio Akron, Guadalajara' },
    { id: 64, group: 'Grupo H', homeTeam: { name: 'Uruguay', code: 'URU' }, awayTeam: { name: 'España', code: 'ESP' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-27T03:00:00Z', venue: 'BMO Field, Toronto' },
    
    // === 27/6 - PRÓXIMOS ===
    { id: 65, group: 'Grupo G', homeTeam: { name: 'Nueva Zelanda', code: 'NZL' }, awayTeam: { name: 'Bélgica', code: 'BEL' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-27T06:00:00Z', venue: 'GEHA Field, Kansas City' },
    { id: 66, group: 'Grupo G', homeTeam: { name: 'Egipto', code: 'EGY' }, awayTeam: { name: 'Irán', code: 'IRN' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-27T06:00:00Z', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 67, group: 'Grupo L', homeTeam: { name: 'Panamá', code: 'PAN' }, awayTeam: { name: 'Inglaterra', code: 'ENG' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-28T00:00:00Z', venue: 'Lincoln Financial Field, Filadelfia' },
    { id: 68, group: 'Grupo L', homeTeam: { name: 'Croacia', code: 'CRO' }, awayTeam: { name: 'Ghana', code: 'GHA' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-28T00:00:00Z', venue: 'SoFi Stadium, Los Ángeles' },
    { id: 69, group: 'Grupo K', homeTeam: { name: 'Colombia', code: 'COL' }, awayTeam: { name: 'Portugal', code: 'POR' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-28T02:30:00Z', venue: 'NRG Stadium, Houston' },
    { id: 70, group: 'Grupo K', homeTeam: { name: 'RD Congo', code: 'COD' }, awayTeam: { name: 'Uzbekistán', code: 'UZB' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-28T02:30:00Z', venue: 'Estadio Azteca, Ciudad de México' },
    { id: 71, group: 'Grupo J', homeTeam: { name: 'Argelia', code: 'ALG' }, awayTeam: { name: 'Austria', code: 'AUT' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-28T05:00:00Z', venue: 'Hard Rock Stadium, Miami' },
    { id: 72, group: 'Grupo J', homeTeam: { name: 'Jordania', code: 'JOR' }, awayTeam: { name: 'Argentina', code: 'ARG' }, score: { fullTime: { home: null, away: null } }, status: 'SCHEDULED', utcDate: '2026-06-28T05:00:00Z', venue: 'AT&T Stadium, Dallas' }
  ];
};

function App() {
  const [matches, setMatches] = useState([]);
  const [originalMatches, setOriginalMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [editMode, setEditMode] = useState(false);
  const [predictions, setPredictions] = useState({});
  const [lastUpdate, setLastUpdate] = useState(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1.0);
  const audioRef = useRef(null);
  
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume));
    }
  }, [volume]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = volume;
        audioRef.current.play().catch(err => console.error('Error:', err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume;
    }
  };

  const fetchMatches = useCallback(() => {
    setLoading(true);
    const completeFixture = generateCompleteFixture();
    setMatches(completeFixture);
    setOriginalMatches(JSON.parse(JSON.stringify(completeFixture)));
    setLastUpdate(new Date());
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  useEffect(() => {
    const saved = localStorage.getItem('worldCup2026_predictions');
    if (saved) {
      setPredictions(JSON.parse(saved));
    }
  }, []);

  const toggleEditMode = () => {
    setEditMode(!editMode);
  };

  const handlePredictionChange = (matchId, homeScore, awayScore) => {
    setPredictions(prev => ({
      ...prev,
      [matchId]: { home: parseInt(homeScore) || 0, away: parseInt(awayScore) || 0 }
    }));
  };

  const savePredictions = () => {
    localStorage.setItem('worldCup2026_predictions', JSON.stringify(predictions));
    alert('✅ Predicciones guardadas correctamente');
  };

  const resetData = () => {
    if (window.confirm('¿Estás seguro de reiniciar todos los datos?')) {
      setPredictions({});
      localStorage.removeItem('worldCup2026_predictions');
      alert('🔄 Datos reiniciados');
    }
  };

  const filteredMatches = matches.filter(match => {
    if (filter === 'finished') return match.status === 'FINISHED';
    if (filter === 'scheduled') return match.status === 'SCHEDULED';
    return true;
  });

  const formatDate = (dateString, match) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor(diff / 60000);

    if (match.status === 'FINISHED') {
      if (days > 0) return `Hace ${days}d`;
      if (hours > 0) return `Hace ${hours}h`;
      if (minutes > 0) return `Hace ${minutes}min`;
    }
    
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', minute: '2-digit', timeZone: 'America/Mexico_City'
    });
  };

  const formatMatchDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', month: 'short', year: 'numeric'
    });
  };

  const getStatusText = (status) => {
    if (status === 'FINISHED') return 'FINALIZADO';
    if (status === 'SCHEDULED') return 'Por jugar';
    return status;
  };

  const getStatusClass = (status) => {
    if (status === 'FINISHED') return 'finished';
    return 'scheduled';
  };

  const getScore = (match) => {
    if (predictions[match.id] && match.status === 'SCHEDULED') {
      return `${predictions[match.id].home} - ${predictions[match.id].away}`;
    }
    if (match.status === 'FINISHED') {
      return `${match.score.fullTime.home ?? 0} - ${match.score.fullTime.away ?? 0}`;
    }
    return 'VS';
  };

  if (loading) {
    return (
      <div className="app-wrapper">
        <AnimatedBackground />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <div className="loading-text">Cargando Mundial 2026...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <AnimatedBackground />
      
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
      >
        <source src="https://res.cloudinary.com/dhvyli5y0/video/upload/v1781644823/Shakira_Burna_Boy_-_Dai_Dai_Official_Audio_-_shakiraVEVO_q57n9p.mp3" type="audio/mpeg" />
      </audio>

      <div className="app-container">
        {editMode && <div className="edit-indicator">✏️ Modo Edición</div>}
        
        <header className="header">
          <h1>🏆 FIFA World Cup 2026</h1>
          <p className="subtitle">Copa Mundial de la FIFA</p>
          <p className="hosts">usa Estados Unidos • 🇲🇽 México • ca Canadá</p>
          <p className="hosts" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
            48 Selecciones • 72 Partidos de Fase de Grupos
          </p>
        </header>

        <MusicControl 
          isPlaying={isPlaying}
          volume={volume}
          onToggle={toggleMusic}
          onVolumeChange={handleVolumeChange}
        />

        <div className="controls">
          <button 
            className={`control-btn ${editMode ? 'active' : ''}`}
            onClick={toggleEditMode}
          >
            {editMode ? '✖️ Salir' : '✏️ Editar Predicciones'}
          </button>
          
          {editMode && (
            <>
              <button className="control-btn primary" onClick={savePredictions}>
                💾 Guardar
              </button>
              <button className="control-btn danger" onClick={resetData}>
                🔄 Reiniciar
              </button>
            </>
          )}
        </div>

        <div className="filters">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            Todos ({matches.length})
          </button>
          <button className={`filter-btn ${filter === 'finished' ? 'active' : ''}`} onClick={() => setFilter('finished')}>
            ✅ Finalizados ({matches.filter(m => m.status === 'FINISHED').length})
          </button>
          <button className={`filter-btn ${filter === 'scheduled' ? 'active' : ''}`} onClick={() => setFilter('scheduled')}>
            📅 Próximos ({matches.filter(m => m.status === 'SCHEDULED').length})
          </button>
        </div>

        <div className="fixture-list">
          {filteredMatches.map((match, index) => (
            <div 
              key={match.id}
              className={`match-card ${editMode && match.status === 'SCHEDULED' ? 'editable' : ''}`}
              style={{ animationDelay: `${index * 0.02}s` }}
            >
              <div className="match-header">
                <span className="match-group">{match.group}</span>
                <span className="match-date-time">{formatMatchDate(match.utcDate)}</span>
              </div>

              <div className="match-content">
                <div className="team">
                  <span className="team-name">{match.homeTeam.name}</span>
                  <TeamFlag code={match.homeTeam.code} teamName={match.homeTeam.name} />
                </div>

                {editMode && match.status === 'SCHEDULED' ? (
                  <div className="score-inputs">
                    <input
                      type="number"
                      min="0"
                      max="99"
                      className="score-input"
                      value={predictions[match.id]?.home ?? 0}
                      onChange={(e) => handlePredictionChange(match.id, e.target.value, predictions[match.id]?.away ?? 0)}
                    />
                    <span className="vs-divider">-</span>
                    <input
                      type="number"
                      min="0"
                      max="99"
                      className="score-input"
                      value={predictions[match.id]?.away ?? 0}
                      onChange={(e) => handlePredictionChange(match.id, predictions[match.id]?.home ?? 0, e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="score-container">
                    <div className="match-score">{getScore(match)}</div>
                    <div className={`match-status ${getStatusClass(match.status)}`}>
                      {getStatusText(match.status)}
                    </div>
                  </div>
                )}

                <div className="team">
                  <TeamFlag code={match.awayTeam.code} teamName={match.awayTeam.name} />
                  <span className="team-name">{match.awayTeam.name}</span>
                </div>
              </div>

              <div className="match-meta">
                <span>{formatDate(match.utcDate, match)}</span>
                {match.venue && <div className="venue">{match.venue.split(',')[0]}</div>}
              </div>
            </div>
          ))}
        </div>

        {lastUpdate && (
          <div style={{ 
            textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)',
            fontSize: '0.85rem', opacity: 0.7
          }}>
            Última actualización: {lastUpdate.toLocaleTimeString('es-ES')}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;