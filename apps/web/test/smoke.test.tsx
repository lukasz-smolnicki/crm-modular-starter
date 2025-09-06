/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import Page from '../app/page';

test('renderuje nagłówek strony głównej', () =>
{
    render(<Page />);
    expect(
        screen.getByRole('heading', { name: /witaj w crm-modular \(web\)/i })
    ).toBeInTheDocument();
});
