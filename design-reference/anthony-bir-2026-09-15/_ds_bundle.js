/* @ds-bundle: {"format":4,"namespace":"AnthonyBirDesignSystem_d6672c","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Rule","sourcePath":"components/core/Rule.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Dialog","sourcePath":"components/surfaces/Dialog.jsx"},{"name":"Pullquote","sourcePath":"components/surfaces/Pullquote.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"e2f60b2b395b","components/core/Button.jsx":"6f66514eee27","components/core/Eyebrow.jsx":"3d4040dbbf7f","components/core/Icon.jsx":"9abb7b158ad6","components/core/IconButton.jsx":"93ba4f177b7e","components/core/Logo.jsx":"4626acb46219","components/core/Rule.jsx":"934592a8ffa4","components/core/Tag.jsx":"f74d70d38669","components/forms/Checkbox.jsx":"0c6e74ee801e","components/forms/Field.jsx":"7b5c3dd7db82","components/forms/Input.jsx":"08fd9e8944c3","components/forms/Select.jsx":"9e7afa1d4f3d","components/forms/Switch.jsx":"1d64df52bc4d","components/forms/Textarea.jsx":"546da5befb7d","components/navigation/SiteFooter.jsx":"aec5191d2262","components/navigation/SiteHeader.jsx":"4ca386816bb8","components/navigation/Tabs.jsx":"0536a596e2e7","components/surfaces/Card.jsx":"6ae060039445","components/surfaces/Dialog.jsx":"ba92ed67aaa0","components/surfaces/Pullquote.jsx":"25d6c0985cb6","ui_kits/personal-site/app.screen.js":"4c99ce38aafa","ui_kits/personal-site/contact.screen.js":"a717bbfb3287","ui_kits/personal-site/home.screen.js":"ef41af915bda","ui_kits/personal-site/notes.screen.js":"5ba791e2084d","ui_kits/personal-site/work.screen.js":"432256ae5017"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AnthonyBirDesignSystem_d6672c = window.AnthonyBirDesignSystem_d6672c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  neutral: {
    color: 'var(--text-secondary)',
    background: 'var(--surface-sunken)',
    border: '1px solid transparent'
  },
  ink: {
    color: 'var(--accent-on-ink)',
    background: 'var(--surface-ink)',
    border: '1px solid var(--surface-ink)'
  },
  outline: {
    color: 'var(--text-primary)',
    background: 'transparent',
    border: '1px solid var(--border-rule)'
  },
  success: {
    color: 'var(--status-success)',
    background: 'var(--status-success-surface)',
    border: '1px solid transparent'
  },
  warning: {
    color: 'var(--status-warning)',
    background: 'var(--status-warning-surface)',
    border: '1px solid transparent'
  },
  danger: {
    color: 'var(--status-danger)',
    background: 'var(--status-danger-surface)',
    border: '1px solid transparent'
  },
  info: {
    color: 'var(--status-info)',
    background: 'var(--status-info-surface)',
    border: '1px solid transparent'
  }
};
function Badge({
  children,
  tone = 'neutral',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '5px 10px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-caps)',
      textTransform: 'uppercase',
      borderRadius: 'var(--radius-xs)',
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizeMap = {
  sm: {
    padding: '8px 18px',
    fontSize: '11px',
    letterSpacing: 'var(--track-eyebrow)'
  },
  md: {
    padding: '13px 28px',
    fontSize: '12px',
    letterSpacing: 'var(--track-eyebrow)'
  },
  lg: {
    padding: '17px 40px',
    fontSize: '13px',
    letterSpacing: 'var(--track-eyebrow)'
  }
};

// Soft (whisper) extrusion: primary and secondary sit on paper, inverse sits on ink bands; ghost stays flat.
const variantMap = {
  primary: {
    background: 'var(--surface-ink)',
    color: 'var(--accent-on-ink)',
    border: '1px solid var(--surface-ink)',
    boxShadow: 'var(--shadow-soft)'
  },
  secondary: {
    background: 'var(--surface-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-hairline)',
    boxShadow: 'var(--shadow-soft)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid transparent',
    boxShadow: 'none'
  },
  inverse: {
    background: 'var(--paper-050)',
    color: 'var(--ink-800)',
    border: '1px solid var(--paper-050)',
    boxShadow: 'var(--shadow-soft-ink)'
  }
};
const hoverMap = {
  primary: {
    background: 'var(--ink-900)',
    borderColor: 'var(--ink-900)',
    boxShadow: 'var(--shadow-soft-hover)'
  },
  secondary: {
    borderColor: 'var(--border-rule)',
    color: 'var(--ink-900)',
    boxShadow: 'var(--shadow-soft-hover)'
  },
  ghost: {
    color: 'var(--ink-800)',
    borderColor: 'var(--border-hairline)'
  },
  inverse: {
    background: 'var(--paper-100)',
    borderColor: 'var(--paper-100)',
    boxShadow: 'var(--shadow-soft-ink-hover)'
  }
};

// Pressed: the extrusion inverts to a deboss. Ghost keeps the 1px nudge.
const pressMap = {
  primary: {
    boxShadow: 'inset 2px 2px 5px rgba(8,12,17,.7),inset -2px -2px 5px rgba(70,90,110,.35)',
    background: 'var(--ink-900)'
  },
  secondary: {
    boxShadow: 'var(--shadow-soft-inset)',
    background: 'var(--surface-page)'
  },
  ghost: {
    transform: 'translateY(1px)'
  },
  inverse: {
    boxShadow: 'var(--shadow-soft-inset)',
    background: 'var(--paper-200)'
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  iconRight,
  iconLeft,
  href,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    width: fullWidth ? '100%' : 'auto',
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--weight-light)',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-xs)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'var(--transition-ui)',
    opacity: disabled ? 0.4 : 1,
    ...sizeMap[size],
    ...variantMap[variant],
    ...(hover && !disabled ? hoverMap[variant] : null),
    ...(press && !disabled ? pressMap[variant] : null),
    ...style
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: href ? undefined : disabled,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Eyebrow({
  children,
  tone = 'muted',
  spacing = 'eyebrow',
  as = 'div',
  style,
  ...rest
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      lineHeight: 1.4,
      textTransform: 'uppercase',
      letterSpacing: spacing === 'signature' ? 'var(--track-signature)' : spacing === 'caps' ? 'var(--track-caps)' : 'var(--track-eyebrow)',
      color: tone === 'ink' ? 'var(--text-primary)' : tone === 'inverse' ? 'var(--accent-on-ink)' : 'var(--text-muted)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Phosphor Icons (Light weight) glyph. Requires the Phosphor Light stylesheet on the page. */
function Icon({
  name,
  size = 16,
  color = 'currentColor',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("i", _extends({
    className: 'ph-light ph-' + name,
    style: {
      fontSize: size,
      lineHeight: 1,
      color,
      display: 'inline-block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  name,
  label,
  variant = 'secondary',
  size = 'md',
  onClick,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const dim = size === 'sm' ? 30 : size === 'lg' ? 48 : 38;
  const variants = {
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-hairline)',
      boxShadow: 'var(--shadow-soft)'
    },
    primary: {
      background: 'var(--surface-ink)',
      color: 'var(--accent-on-ink)',
      border: '1px solid var(--surface-ink)',
      boxShadow: 'var(--shadow-soft)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)',
      border: '1px solid transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-xs)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'var(--transition-ui)',
      ...variants[variant],
      ...(hover && !disabled ? {
        borderColor: variant === 'primary' ? 'var(--ink-900)' : 'var(--border-strong)',
        background: variant === 'primary' ? 'var(--ink-900)' : variant === 'ghost' ? 'transparent' : 'var(--surface-card)',
        color: variant === 'primary' ? 'var(--accent-on-ink)' : 'var(--ink-900)',
        boxShadow: variant === 'ghost' ? 'none' : 'var(--shadow-soft-hover)'
      } : null),
      ...(press && !disabled ? variant === 'ghost' ? {
        transform: 'translateY(1px)'
      } : {
        boxShadow: variant === 'primary' ? 'inset 2px 2px 5px rgba(8,12,17,.7),inset -2px -2px 5px rgba(70,90,110,.35)' : 'var(--shadow-soft-inset)',
        background: variant === 'primary' ? 'var(--ink-900)' : 'var(--surface-page)'
      } : null),
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: size === 'lg' ? 20 : 16
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const src = {
  mark: 'assets/mark.png',
  horizontal: 'assets/lockup-horizontal.png',
  stacked: 'assets/lockup-stacked.png',
  signet: 'assets/signet.png',
  'mark-reverse': 'assets/mark-reverse.png',
  'horizontal-reverse': 'assets/lockup-horizontal-reverse.png',
  'stacked-reverse': 'assets/lockup-stacked-reverse.png',
  'horizontal-ink': 'assets/lockup-horizontal-ink.png',
  'stacked-ink': 'assets/lockup-stacked-ink.png',
  'signet-alpha': 'assets/signet-alpha.png',
  'mark-ink': 'assets/mark-ink.png'
};
function Logo({
  variant = 'mark',
  height = 48,
  base = '',
  alt = 'Anthony Bir',
  style,
  ...rest
}) {
  const file = src[variant] || src.mark;
  return /*#__PURE__*/React.createElement("img", _extends({
    src: (base ? base.replace(/\/$/, '') + '/' : '') + file,
    alt: alt,
    style: {
      height,
      width: 'auto',
      maxWidth: '100%',
      alignSelf: 'flex-start',
      flexShrink: 0,
      objectFit: 'contain',
      display: 'block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Rule.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Rule({
  width = 72,
  tone = 'rule',
  align = 'left',
  vertical = false,
  style,
  ...rest
}) {
  const color = tone === 'strong' ? 'var(--border-strong)' : tone === 'hairline' ? 'var(--border-hairline)' : 'var(--border-rule)';
  if (vertical) return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-block',
      width: 1,
      height: width,
      background: color,
      ...style
    }
  }, rest));
  return /*#__PURE__*/React.createElement("hr", _extends({
    style: {
      border: 0,
      height: 1,
      background: color,
      width: width === 'full' ? '100%' : width,
      margin: align === 'center' ? '0 auto' : 0,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Rule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Rule.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  children,
  onRemove,
  selected = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 12px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-caption)',
      letterSpacing: 'var(--track-caps)',
      textTransform: 'uppercase',
      borderRadius: 'var(--radius-xs)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'var(--transition-ui)',
      border: '1px solid ' + (selected ? 'var(--border-strong)' : hover ? 'var(--border-rule)' : 'var(--border-hairline)'),
      background: selected ? 'var(--surface-ink)' : 'var(--surface-card)',
      boxShadow: selected ? 'inset 2px 2px 5px rgba(8,12,17,.6),inset -2px -2px 5px rgba(70,90,110,.35)' : hover && onClick ? 'var(--shadow-soft-hover)' : 'var(--shadow-soft)',
      color: selected ? 'var(--accent-on-ink)' : 'var(--text-secondary)',
      ...style
    }
  }, rest), children, onRemove ? /*#__PURE__*/React.createElement("i", {
    className: "ph-light ph-x",
    style: {
      fontSize: 11,
      cursor: 'pointer'
    },
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    }
  }) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  checked,
  defaultChecked,
  label,
  disabled = false,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = checked === undefined ? internal : checked;
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (checked === undefined) setInternal(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 17,
      height: 17,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid ' + (on ? 'var(--surface-ink)' : 'var(--border-rule)'),
      background: on ? 'var(--surface-ink)' : 'var(--surface-page)',
      boxShadow: on ? 'var(--shadow-soft)' : 'var(--shadow-soft-inset)',
      borderRadius: 'var(--radius-xs)',
      transition: 'var(--transition-ui)'
    }
  }, on ? /*#__PURE__*/React.createElement("i", {
    className: "ph-light ph-check",
    style: {
      fontSize: 11,
      color: 'var(--accent-on-ink)'
    }
  }) : null), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Field({
  label,
  hint,
  error,
  required = false,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, rest), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--status-danger)'
    }
  }, " *") : null) : null, children, error ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-body-sm)',
      color: 'var(--status-danger)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-body-sm)',
      color: 'var(--text-muted)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const controlStyle = (focus, invalid) => ({
  width: '100%',
  padding: '12px 14px',
  fontFamily: 'var(--font-sans)',
  fontWeight: 'var(--weight-light)',
  fontSize: 'var(--text-body)',
  color: 'var(--text-primary)',
  background: focus ? 'var(--surface-raised)' : 'var(--surface-page)',
  border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-hairline)'),
  // Soft: debossed at rest, rises flat on focus
  boxShadow: focus ? 'var(--shadow-soft)' : 'var(--shadow-soft-inset)',
  borderRadius: 'var(--radius-xs)',
  outline: 'none',
  transition: 'var(--transition-ui)'
});
function Input({
  value,
  defaultValue,
  placeholder,
  type = 'text',
  invalid = false,
  disabled = false,
  onChange,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    defaultValue: defaultValue,
    placeholder: placeholder,
    disabled: disabled,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlStyle(focus, invalid),
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const controlStyle = (focus, invalid) => ({
  width: '100%',
  padding: '12px 14px',
  fontFamily: 'var(--font-sans)',
  fontWeight: 'var(--weight-light)',
  fontSize: 'var(--text-body)',
  color: 'var(--text-primary)',
  background: focus ? 'var(--surface-raised)' : 'var(--surface-page)',
  border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-hairline)'),
  // Soft: debossed at rest, rises flat on focus
  boxShadow: focus ? 'var(--shadow-soft)' : 'var(--shadow-soft-inset)',
  borderRadius: 'var(--radius-xs)',
  outline: 'none',
  transition: 'var(--transition-ui)'
});
function Select({
  value,
  defaultValue,
  options = [],
  placeholder,
  disabled = false,
  invalid = false,
  onChange,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    value: value,
    defaultValue: defaultValue,
    disabled: disabled,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlStyle(focus, invalid),
      appearance: 'none',
      paddingRight: 38,
      cursor: 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder) : null, options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("i", {
    className: "ph-light ph-caret-down",
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: 14,
      color: 'var(--text-muted)',
      pointerEvents: 'none'
    }
  }));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  checked,
  defaultChecked,
  label,
  disabled = false,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = checked === undefined ? internal : checked;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: toggle,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 20,
      borderRadius: 'var(--radius-pill)',
      position: 'relative',
      background: on ? 'var(--surface-ink)' : 'var(--surface-sunken)',
      border: '1px solid ' + (on ? 'var(--surface-ink)' : 'var(--border-hairline)'),
      boxShadow: on ? 'inset 2px 2px 5px rgba(8,12,17,.6),inset -2px -2px 5px rgba(70,90,110,.35)' : 'var(--shadow-soft-inset)',
      transition: 'var(--transition-ui)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: on ? 21 : 2,
      width: 14,
      height: 14,
      borderRadius: 'var(--radius-circle)',
      background: on ? 'var(--paper-050)' : 'var(--paper-000)',
      boxShadow: on ? '1px 1px 3px rgba(8,12,17,.5)' : 'var(--shadow-soft)',
      transition: 'left var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard)'
    }
  })), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const controlStyle = (focus, invalid) => ({
  width: '100%',
  padding: '12px 14px',
  fontFamily: 'var(--font-sans)',
  fontWeight: 'var(--weight-light)',
  fontSize: 'var(--text-body)',
  color: 'var(--text-primary)',
  background: focus ? 'var(--surface-raised)' : 'var(--surface-page)',
  border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-hairline)'),
  // Soft: debossed at rest, rises flat on focus
  boxShadow: focus ? 'var(--shadow-soft)' : 'var(--shadow-soft-inset)',
  borderRadius: 'var(--radius-xs)',
  outline: 'none',
  transition: 'var(--transition-ui)'
});
function Textarea({
  value,
  defaultValue,
  placeholder,
  rows = 4,
  invalid = false,
  disabled = false,
  onChange,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows,
    value: value,
    defaultValue: defaultValue,
    placeholder: placeholder,
    disabled: disabled,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlStyle(focus, invalid),
      lineHeight: 'var(--leading-body)',
      resize: 'vertical',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SiteFooter({
  tagline = 'Builder of people, ideas and a brighter tomorrow',
  links = [],
  base = '',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      borderTop: '1px solid var(--border-hairline)',
      background: 'var(--surface-page)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-page)',
      margin: '0 auto',
      padding: 'var(--space-8) var(--gutter-page)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "signet-alpha",
    height: 40,
    base: base
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-caps)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, tagline)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href || '#',
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      textDecoration: 'none',
      borderBottom: 0
    }
  }, l.label)))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SiteHeader({
  items = [],
  active,
  onNavigate,
  base = '',
  cta,
  sticky = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: sticky ? 'sticky' : 'static',
      top: 0,
      zIndex: 40,
      background: 'color-mix(in srgb, var(--surface-page) 88%, transparent)',
      backdropFilter: 'var(--blur-veil)',
      borderBottom: '1px solid var(--border-hairline)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-page)',
      margin: '0 auto',
      padding: '18px var(--gutter-page)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "mark-ink",
    height: 30,
    base: base
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-6)'
    }
  }, items.map(it => {
    const item = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    const on = item.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      onClick: () => onNavigate && onNavigate(item.value),
      style: {
        appearance: 'none',
        background: 'none',
        border: 0,
        padding: 0,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--weight-light)',
        fontSize: 'var(--text-eyebrow)',
        letterSpacing: 'var(--track-eyebrow)',
        textTransform: 'uppercase',
        color: on ? 'var(--text-primary)' : 'var(--text-muted)',
        transition: 'var(--transition-ui)'
      }
    }, item.label);
  }), cta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    onClick: cta.onClick
  }, cta.label) : null)));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(items[0] && (items[0].value || items[0]));
  const active = value === undefined ? internal : value;
  const select = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-soft-inset)',
      ...style
    }
  }, rest), items.map(it => {
    const item = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    const on = item.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => select(item.value),
      style: {
        appearance: 'none',
        border: '1px solid ' + (on ? 'var(--border-hairline)' : 'transparent'),
        background: on ? 'var(--surface-card)' : 'transparent',
        boxShadow: on ? 'var(--shadow-soft)' : 'none',
        borderRadius: 'var(--radius-xs)',
        padding: '9px 18px',
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--weight-light)',
        fontSize: 'var(--text-eyebrow)',
        letterSpacing: 'var(--track-eyebrow)',
        textTransform: 'uppercase',
        color: on ? 'var(--text-primary)' : 'var(--text-muted)',
        transition: 'var(--transition-ui)'
      }
    }, item.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  tone = 'paper',
  ground = 'paper',
  interactive = false,
  padding = 'var(--space-6)',
  style,
  onClick,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const onInk = ground === 'ink';
  const soft = onInk ? 'var(--shadow-soft-ink)' : 'var(--shadow-soft)';
  const softHover = onInk ? 'var(--shadow-soft-ink-hover)' : 'var(--shadow-soft-hover)';
  const tones = {
    paper: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-hairline)',
      boxShadow: soft
    },
    raised: {
      background: 'var(--surface-raised)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-hairline)',
      boxShadow: soft
    },
    sunken: {
      background: 'var(--surface-sunken)',
      color: 'var(--text-primary)',
      border: '1px solid transparent',
      boxShadow: onInk ? 'var(--shadow-soft-ink-inset)' : 'var(--shadow-soft-inset)'
    },
    ink: {
      background: 'var(--surface-ink)',
      color: 'var(--accent-on-ink)',
      border: '1px solid var(--ink-700)',
      boxShadow: soft
    }
  };
  const lift = interactive && hover && tone !== 'sunken';
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      padding,
      borderRadius: 'var(--radius-sm)',
      transition: 'var(--transition-ui)',
      cursor: interactive ? 'pointer' : 'default',
      ...tones[tone],
      ...(lift ? {
        borderColor: tone === 'ink' ? 'var(--ink-600)' : 'var(--border-rule)',
        boxShadow: softHover,
        transform: 'translateY(-1px)'
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Dialog({
  open = false,
  title,
  eyebrow,
  children,
  footer,
  onClose,
  width = 480,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'var(--overlay-scrim)',
      backdropFilter: 'var(--blur-veil)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-5)',
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-modal": "true",
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-soft-hover), var(--shadow-lg)',
      padding: 'var(--space-7)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-subtitle)'
    }
  }, title) : null), onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "x",
    label: "Close",
    variant: "ghost",
    size: "sm",
    onClick: onClose
  }) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-body)',
      color: 'var(--text-secondary)'
    }
  }, children), footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      justifyContent: 'flex-end'
    }
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Pullquote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Pullquote({
  children,
  attribution,
  align = 'left',
  size = 'md',
  style,
  ...rest
}) {
  const sizes = {
    sm: 'var(--text-subtitle)',
    md: 'var(--text-display-3)',
    lg: 'var(--text-display-2)'
  };
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: sizes[size],
      lineHeight: 'var(--leading-display)',
      letterSpacing: 'var(--track-display)',
      color: 'var(--text-primary)',
      maxWidth: 'var(--measure-narrow)',
      textWrap: 'pretty'
    }
  }, children), /*#__PURE__*/React.createElement("hr", {
    style: {
      border: 0,
      height: 1,
      width: 72,
      background: 'var(--border-rule)',
      margin: 0
    }
  }), attribution ? /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, attribution) : null);
}
Object.assign(__ds_scope, { Pullquote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Pullquote.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/app.screen.js
try { (() => {
const DS = () => window.AnthonyBirDesignSystem_d6672c;
const SiteHeader = props => React.createElement(DS().SiteHeader, props, props && props.children);
const SiteFooter = props => React.createElement(DS().SiteFooter, props, props && props.children);
const NAV = [{
  value: 'home',
  label: 'Home'
}, {
  value: 'work',
  label: 'Work'
}, {
  value: 'notes',
  label: 'Notes'
}, {
  value: 'contact',
  label: 'Contact'
}];
function App() {
  const [screen, setScreen] = React.useState('home');
  const Screen = {
    home: window.Home,
    work: window.Work,
    notes: window.Notes,
    contact: window.Contact
  }[screen] || (() => null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    base: "../..",
    items: NAV,
    active: screen,
    onNavigate: setScreen,
    cta: {
      label: 'Get in touch',
      onClick: () => setScreen('contact')
    }
  }), /*#__PURE__*/React.createElement("main", {
    key: screen,
    className: "reveal",
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Screen, {
    go: setScreen
  })), /*#__PURE__*/React.createElement(SiteFooter, {
    base: "../..",
    links: [{
      label: 'LinkedIn'
    }, {
      label: 'Email'
    }, {
      label: 'Résumé'
    }]
  }));
}
window.__abMount = () => {
  const el = document.getElementById('root');
  if (!window.__abRoot) window.__abRoot = ReactDOM.createRoot(el);
  window.__abRoot.render(/*#__PURE__*/React.createElement(App, null));
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/app.screen.js", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/contact.screen.js
try { (() => {
const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Eyebrow = props => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = props => React.createElement(DS().Rule, props, props && props.children);
const Card = props => React.createElement(DS().Card, props, props && props.children);
const Icon = props => React.createElement(DS().Icon, props, props && props.children);
const Button = props => React.createElement(DS().Button, props, props && props.children);
const Field = props => React.createElement(DS().Field, props, props && props.children);
const Input = props => React.createElement(DS().Input, props, props && props.children);
const Textarea = props => React.createElement(DS().Textarea, props, props && props.children);
const Select = props => React.createElement(DS().Select, props, props && props.children);
const Switch = props => React.createElement(DS().Switch, props, props && props.children);
const Dialog = props => React.createElement(DS().Dialog, props, props && props.children);
const Logo = props => React.createElement(DS().Logo, props, props && props.children);
function Contact() {
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-page)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--gutter-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '.8fr 1.2fr',
      gap: 'var(--space-9)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "signet-alpha",
    base: "../..",
    height: 72
  }), /*#__PURE__*/React.createElement(Eyebrow, null, "Contact"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-display-3)'
    }
  }, "Tell me what you are building"), /*#__PURE__*/React.createElement(Rule, {
    width: 72
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-secondary)'
    }
  }, "Advisory, board work, and the occasional talk. I read everything and reply within a week."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      marginTop: 'var(--space-2)'
    }
  }, [['envelope-simple', 'hello@anthonybir.com'], ['linkedin-logo', 'in/anthonybir'], ['compass', 'Asunción · remote']].map(([ic, txt]) => /*#__PURE__*/React.createElement("div", {
    key: txt,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: 'var(--text-secondary)',
      fontSize: 'var(--text-body-sm)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 17,
    color: "var(--text-muted)"
  }), txt)))), /*#__PURE__*/React.createElement(Card, {
    padding: "var(--space-7)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Name",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Your name"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Email",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    type: "email",
    placeholder: "you@company.com"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Topic"
  }, /*#__PURE__*/React.createElement(Select, {
    placeholder: "Choose a topic",
    options: ['Advisory', 'Board work', 'Speaking', 'Something else']
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Timing"
  }, /*#__PURE__*/React.createElement(Select, {
    placeholder: "When",
    options: ['This quarter', 'Next quarter', 'Exploring']
  })), /*#__PURE__*/React.createElement(Field, {
    label: "What are you building?",
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 5,
    placeholder: "A paragraph is plenty."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    label: "Happy to be added to the monthly note",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Button, {
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right"
    }),
    onClick: () => setOpen(true)
  }, "Send"))))), /*#__PURE__*/React.createElement(Dialog, {
    open: open,
    eyebrow: "Received",
    title: "Thank you \u2014 your note is in",
    onClose: () => setOpen(false),
    footer: /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: () => setOpen(false)
    }, "Close")
  }, "I reply within a week. If it is urgent, say so in the subject line and I will move faster."));
}
Object.assign(window, {
  Contact
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/contact.screen.js", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/home.screen.js
try { (() => {
const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Button = props => React.createElement(DS().Button, props, props && props.children);
const Icon = props => React.createElement(DS().Icon, props, props && props.children);
const Eyebrow = props => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = props => React.createElement(DS().Rule, props, props && props.children);
const Card = props => React.createElement(DS().Card, props, props && props.children);
const Pullquote = props => React.createElement(DS().Pullquote, props, props && props.children);
const Logo = props => React.createElement(DS().Logo, props, props && props.children);
const section = {
  maxWidth: 'var(--container-page)',
  margin: '0 auto',
  padding: '0 var(--gutter-page)'
};
function Home({
  go
}) {
  const pillars = [{
    icon: 'users-three',
    label: 'People',
    body: 'Teams that keep their standards when the founder leaves the room.'
  }, {
    icon: 'lightbulb',
    label: 'Ideas',
    body: 'Concepts pushed until they are simple enough to be repeated.'
  }, {
    icon: 'blueprint',
    label: 'Systems',
    body: 'The operating rhythm that turns intent into shipped work.'
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...section,
      paddingTop: 'var(--space-10)',
      paddingBottom: 'var(--space-9)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.25fr .75fr',
      gap: 'var(--space-9)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    spacing: "signature"
  }, "Director \xB7 Builder"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-display-1)',
      lineHeight: 'var(--leading-tight)'
    }
  }, "Builder of people, ideas and a brighter tomorrow"), /*#__PURE__*/React.createElement(Rule, {
    width: 72
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 'var(--measure-body)',
      fontSize: 'var(--text-body-lg)',
      color: 'var(--text-secondary)'
    }
  }, "I lead teams and build the systems that let them do their best work \u2014 strategy, people, products, and the greater possibilities that follow."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      marginTop: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: () => go('contact'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right"
    })
  }, "Start a conversation"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    onClick: () => go('work')
  }, "See the work"))), /*#__PURE__*/React.createElement(Logo, {
    variant: "stacked-ink",
    base: "../..",
    height: "auto",
    style: {
      width: '100%',
      maxWidth: 340,
      height: 'auto',
      alignSelf: 'center',
      margin: '0 auto'
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-ink)',
      padding: 'var(--space-9) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...section,
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--space-7)'
    }
  }, pillars.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.label,
    tone: "ink",
    ground: "ink",
    padding: "var(--space-6)",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: p.icon,
    size: 26,
    color: "var(--ink-200)"
  }), /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "inverse",
    spacing: "eyebrow"
  }, p.label), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--ink-100)',
      fontSize: 'var(--text-body)'
    }
  }, p.body))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...section,
      padding: 'var(--space-9) var(--gutter-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-9)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Pullquote, {
    attribution: "Operating note, 2026"
  }, "Systems outlive enthusiasm."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-4)'
    }
  }, [['14', 'Teams led'], ['3', 'Countries'], ['08', 'Years directing'], ['∞', 'Greater possibilities']].map(([n, l]) => /*#__PURE__*/React.createElement(Card, {
    key: l,
    padding: "var(--space-5)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '40px',
      lineHeight: 1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, l)))))));
}
Object.assign(window, {
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/home.screen.js", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/notes.screen.js
try { (() => {
const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Eyebrow = props => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = props => React.createElement(DS().Rule, props, props && props.children);
const Card = props => React.createElement(DS().Card, props, props && props.children);
const Icon = props => React.createElement(DS().Icon, props, props && props.children);
const Button = props => React.createElement(DS().Button, props, props && props.children);
const Field = props => React.createElement(DS().Field, props, props && props.children);
const Input = props => React.createElement(DS().Input, props, props && props.children);
const Checkbox = props => React.createElement(DS().Checkbox, props, props && props.children);
const NOTES = [{
  date: '12 Aug 2026',
  title: 'Write the hiring bar down',
  read: '4 min',
  body: 'A standard that only lives in your head is a preference, not a bar.'
}, {
  date: '30 Jun 2026',
  title: 'Meetings are a product',
  read: '6 min',
  body: 'Agenda, owner, decision. If one is missing, cancel it and send a note instead.'
}, {
  date: '14 May 2026',
  title: 'Delegate the decision, not the task',
  read: '5 min',
  body: 'Handing over work without the authority to choose is just supervision.'
}];
function Notes() {
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-page)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--gutter-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr .6fr',
      gap: 'var(--space-9)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Notes"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-display-2)'
    }
  }, "Working in the open"), /*#__PURE__*/React.createElement(Rule, {
    width: 72
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)'
    }
  }, NOTES.map(n => /*#__PURE__*/React.createElement("article", {
    key: n.title,
    style: {
      borderTop: '1px solid var(--border-hairline)',
      paddingTop: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    spacing: "caps"
  }, n.date), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-mono)',
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, n.read)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-title)'
    }
  }, n.title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-secondary)',
      maxWidth: 'var(--measure-body)'
    }
  }, n.body), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      border: 0,
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase'
    }
  }, "Read the note ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  })))))), /*#__PURE__*/React.createElement(Card, {
    tone: "sunken",
    padding: "var(--space-6)",
    style: {
      position: 'sticky',
      top: 100
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "One note a month"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-subtitle)',
      marginTop: 12
    }
  }, "No cadence, no filler"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-secondary)',
      fontSize: 'var(--text-body-sm)',
      marginTop: 10
    }
  }, "I write when something is worth writing. Unsubscribe in one click."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Email"
  }, /*#__PURE__*/React.createElement(Input, {
    type: "email",
    placeholder: "you@company.com"
  })), /*#__PURE__*/React.createElement(Checkbox, {
    label: "I'd also like the occasional talk invite"
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    onClick: () => setSent(true)
  }, sent ? 'Subscribed' : 'Subscribe')))));
}
Object.assign(window, {
  Notes
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/notes.screen.js", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/work.screen.js
try { (() => {
const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Eyebrow = props => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = props => React.createElement(DS().Rule, props, props && props.children);
const Card = props => React.createElement(DS().Card, props, props && props.children);
const Tag = props => React.createElement(DS().Tag, props, props && props.children);
const Badge = props => React.createElement(DS().Badge, props, props && props.children);
const Icon = props => React.createElement(DS().Icon, props, props && props.children);
const Tabs = props => React.createElement(DS().Tabs, props, props && props.children);
const workSection = {
  maxWidth: 'var(--container-page)',
  margin: '0 auto',
  padding: 'var(--space-9) var(--gutter-page)'
};
const ENTRIES = [{
  year: '2026',
  title: 'Operating rhythm for a scaling team',
  discipline: 'Systems',
  status: 'Current',
  body: 'A weekly cadence, one page of metrics, and a hiring bar written down.'
}, {
  year: '2025',
  title: 'Leadership programme, three countries',
  discipline: 'People',
  status: 'Shipped',
  body: 'Managers trained on the same standards, in their own language and market.'
}, {
  year: '2024',
  title: 'Product portfolio review',
  discipline: 'Strategy',
  status: 'Shipped',
  body: 'Twenty-one initiatives reduced to four, with owners and dates attached.'
}, {
  year: '2023',
  title: 'Service blueprint and handover',
  discipline: 'Products',
  status: 'Shipped',
  body: 'Front-of-house and back-of-house mapped end to end, then handed to the team.'
}];
function Work() {
  const [filter, setFilter] = React.useState('All');
  const list = filter === 'All' ? ENTRIES : ENTRIES.filter(e => e.discipline === filter);
  return /*#__PURE__*/React.createElement("div", {
    style: workSection
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Selected work"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-display-2)'
    }
  }, "Strategy, people, products"), /*#__PURE__*/React.createElement(Rule, {
    width: 72
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      marginBottom: 'var(--space-6)'
    }
  }, ['All', 'Strategy', 'People', 'Products', 'Systems'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    selected: filter === t,
    onClick: () => setFilter(t)
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, list.map(e => /*#__PURE__*/React.createElement(Card, {
    key: e.title,
    interactive: true,
    padding: "var(--space-6)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '96px 1fr auto',
      gap: 'var(--space-6)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-mono)',
      color: 'var(--text-muted)',
      paddingTop: 6
    }
  }, e.year), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-subtitle)'
    }
  }, e.title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-secondary)',
      fontSize: 'var(--text-body-sm)',
      maxWidth: 'var(--measure-body)'
    }
  }, e.body), /*#__PURE__*/React.createElement(Eyebrow, {
    spacing: "caps"
  }, e.discipline)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: e.status === 'Current' ? 'ink' : 'outline'
  }, e.status), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 18,
    color: "var(--text-muted)"
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: ['Approach', 'Advisory', 'Speaking']
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-5)',
      color: 'var(--text-secondary)',
      maxWidth: 'var(--measure-body)'
    }
  }, "Engagements start with two weeks of listening, then a written plan. Nothing moves before the plan is agreed.")));
}
Object.assign(window, {
  Work
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/work.screen.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Rule = __ds_scope.Rule;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Pullquote = __ds_scope.Pullquote;

})();
