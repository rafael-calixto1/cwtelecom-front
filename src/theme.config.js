// Theme Configuration - Bridge Theme Style
export const themeConfig = {
  colors: {
    primary: '#1abc9c',
    primary_alt: '#31c8a2',
    accent: '#ae66fd',
    dark: '#303030',
    light_gray: '#f6f6f6',
    medium_gray: '#818181',
    text: '#303030',
    text_secondary: '#818181',
    background: '#f6f6f6',
    white: '#ffffff',
  },

  typography: {
    font_family: "'Raleway', sans-serif",
    body_font_size: '14px',
    body_line_height: '26px',
    body_font_weight: '400',
    headings_color: '#303030',
    link_color: '#303030',
    link_hover_color: '#1abc9c',
  },

  spacing: {
    container_max_width: '1200px',
    container_padding: '20px',
    section_padding: '60px 0',
    element_spacing: '20px',
  },

  transitions: {
    default: 'all 0.3s ease-out',
    fast: 'all 0.1s linear',
    slow: 'all 1.3s ease-out',
  },

  gradient: {
    primary_gradient: 'linear-gradient(to right, #31c8a2, #ae66fd)',
    reverse_gradient: 'linear-gradient(to right, #ae66fd, #31c8a2)',
  },
};

export default themeConfig;
