import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { PageDocumentDto } from './pages-site-dto';

const validDocument = () => ({
  version: 1,
  footer: { primary: '© 2026' },
  sections: [
    {
      id: 'work',
      type: 'gallery',
      columns: 3,
      fields: { title: 'Work' },
      items: [
        {
          id: 'cares',
          icon: 'heart-handshake',
          fields: { name: 'CARES', stack: ['React', 'NestJS'] },
          links: [
            { label: 'View project', href: 'https://example.com' },
            { label: 'Source', href: '' },
          ],
        },
      ],
    },
  ],
});

const errorsFor = (document: unknown) =>
  validateSync(plainToInstance(PageDocumentDto, document), {
    whitelist: true,
    forbidNonWhitelisted: true,
  });

describe('PageDocumentDto', () => {
  it('accepts a well-formed document', () => {
    expect(errorsFor(validDocument())).toHaveLength(0);
  });

  it('rejects a javascript: link', () => {
    const document = validDocument();
    document.sections[0].items[0].links[0].href = 'javascript:alert(1)';
    expect(errorsFor(document)).not.toHaveLength(0);
  });

  it('rejects an unknown section type and out-of-range columns', () => {
    const document = validDocument();
    Object.assign(document.sections[0], { type: 'script', columns: 9 });
    expect(errorsFor(document)).not.toHaveLength(0);
  });

  it('rejects field values that are not strings or string lists', () => {
    const document = validDocument();
    Object.assign(document.sections[0].items[0].fields, { name: { html: 1 } });
    expect(errorsFor(document)).not.toHaveLength(0);
  });

  it('rejects unexpected properties on a section', () => {
    const document = validDocument();
    Object.assign(document.sections[0], { html: '<script>' });
    expect(errorsFor(document)).not.toHaveLength(0);
  });
});
