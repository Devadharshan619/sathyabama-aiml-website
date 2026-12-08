import RichText from './RichText';
import { Placeholder, ImagePlaceholder } from './Placeholder';
import { linkProps } from '../../utils/links';

/**
 * Renders the content "blocks" used in the data files.
 * Supported types: p, h, h2, note, ul, ol, deflist, linklist, img, imgPlaceholder,
 * table, logoTable, placeholder.
 */
function Block({ block }) {
  const align = block.align ? `text-align-${block.align}` : '';
  switch (block.type) {
    case 'p':
      return (
        <p className={`${align} ${block.serif ? 'serif' : ''} ${block.strong ? 'block-strong' : ''}`.trim()}>
          <RichText text={block.text} />
        </p>
      );
    case 'h':
      return <h3 className={`block-h3 ${block.center ? 'text-align-center' : ''}`}>{block.text}</h3>;
    case 'h2':
      return <h2 className={`block-h2 ${block.italic ? 'block-h2--italic' : ''}`}>{block.text}</h2>;
    case 'note':
      return (
        <p className="block-note">
          <RichText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className={`sb-list ${block.columns ? 'sb-list--columns' : ''} ${block.muted ? 'sb-list--muted' : ''}`}>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="sb-olist">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case 'deflist':
      return (
        <ul className="sb-list sb-list--def">
          {block.items.map((item) => (
            <li key={item.term}>
              <strong>{item.term}</strong>: <RichText text={item.text} />
            </li>
          ))}
        </ul>
      );
    case 'linklist':
      return (
        <ul className="sb-list sb-list--links">
          {block.items.map((item) => (
            <li key={item.label}>
              <a href={item.href} {...linkProps(item.href)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      );
    case 'img':
      return (
        <figure className="block-figure">
          <img src={block.src} alt={block.alt || ''} width={block.width} height={block.height} loading="lazy" decoding="async" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case 'imgPlaceholder':
      return <ImagePlaceholder label={block.label} width={block.width} height={block.height} className="block-figure" />;
    case 'table':
      return (
        <div className="table-wrap">
          <table className="sb-table">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'logoTable':
      return (
        <div className="table-wrap">
          <table className="sb-table sb-table--logos">
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.text}>
                  <td>
                    <img src={row.src} alt={row.alt} width={row.width} height={row.height} loading="lazy" />
                  </td>
                  <td>{row.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'placeholder':
      return <Placeholder title={block.title} text={block.text} />;
    default:
      return null;
  }
}

export default function Blocks({ blocks = [] }) {
  return blocks.map((block, i) => <Block key={i} block={block} />);
}
