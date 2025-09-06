import React from 'react';
import { render, screen } from '@testing-library/react-native';
import App from '../App';

test('wyświetla napis na ekranie', () =>
{
    render(<App />);
    expect(screen.getByText(/hello from mobile \(expo\)!/i)).toBeTruthy();
});
