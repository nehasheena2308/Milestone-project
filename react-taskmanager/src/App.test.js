import { render, screen } from '@testing-library/react';
import AddTask from './components/addtask';
import { MemoryRouter } from 'react-router-dom';

test('renders greeting text for user page', () => {
    render(
        <MemoryRouter>
            <AddTask addTask={() => {}} />
        </MemoryRouter>
    );

    expect(screen.getByText('Task Manager App')).toBeInTheDocument();
});
