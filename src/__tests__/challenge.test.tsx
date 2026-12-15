import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import AlertCard from '../components/AlertCard';
import AlertList from '../components/AlertList';
import FilterBar from '../components/FilterBar';
import AlertsScreen from '../AlertsScreen';
import type { Alert } from '../api';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const openAlert: Alert = { id: 'a1', title: 'Person at loading dock', camera: 'Dock 2', severity: 'high', acknowledged: false };
const doneAlert: Alert = { id: 'a3', title: 'Gate left open', camera: 'Main gate', severity: 'low', acknowledged: true };
const sample = (): Alert[] => [
  { ...openAlert },
  { id: 'a2', title: 'Vehicle in fire lane', camera: 'North lot', severity: 'medium', acknowledged: false },
  { ...doneAlert },
];

describe('Part 1: AlertCard', () => {
  test('1a. shows the title and camera', () => {
    render(<AlertCard alert={openAlert} onAcknowledge={() => {}} />);
    expect(screen.getByText('Person at loading dock')).toBeTruthy();
    expect(screen.getByText('Dock 2')).toBeTruthy();
  });

  test('1b. pressing Acknowledge calls onAcknowledge with the id', () => {
    const onAcknowledge = vi.fn();
    render(<AlertCard alert={openAlert} onAcknowledge={onAcknowledge} />);
    fireEvent.click(screen.getByText('Acknowledge'));
    expect(onAcknowledge).toHaveBeenCalledWith('a1');
  });

  test('1c. an acknowledged alert shows "Acknowledged" and no button', () => {
    render(<AlertCard alert={doneAlert} onAcknowledge={() => {}} />);
    expect(screen.getByText('Acknowledged')).toBeTruthy();
    expect(screen.queryByText('Acknowledge')).toBeNull();
  });
});

describe('Part 2: AlertList', () => {
  test('2a. renders one card per alert', () => {
    render(<AlertList alerts={sample()} onAcknowledge={() => {}} />);
    expect(screen.getByText('Person at loading dock')).toBeTruthy();
    expect(screen.getByText('Vehicle in fire lane')).toBeTruthy();
    expect(screen.getByText('Gate left open')).toBeTruthy();
  });

  test('2b. shows "No alerts" for an empty list', () => {
    render(<AlertList alerts={[]} onAcknowledge={() => {}} />);
    expect(screen.getByText('No alerts')).toBeTruthy();
  });

  test('2c. passes onAcknowledge down to each card', () => {
    const onAcknowledge = vi.fn();
    render(<AlertList alerts={sample()} onAcknowledge={onAcknowledge} />);
    fireEvent.click(screen.getAllByText('Acknowledge')[1]);
    expect(onAcknowledge).toHaveBeenCalledWith('a2');
  });
});

describe('Part 3: AlertsScreen', () => {
  test('3a. shows "Loading..." and then the alerts', async () => {
    render(<AlertsScreen fetchAlerts={async () => sample()} />);
    expect(screen.getByText('Loading...')).toBeTruthy();
    expect(await screen.findByText('Person at loading dock')).toBeTruthy();
    expect(screen.queryByText('Loading...')).toBeNull();
  });

  test('3b. fetches only once when the screen appears', async () => {
    const fetchAlerts = vi.fn(async () => sample());
    render(<AlertsScreen fetchAlerts={fetchAlerts} />);
    await screen.findByText('Person at loading dock');
    expect(fetchAlerts).toHaveBeenCalledTimes(1);
  });

  test('3c. shows an error message if loading fails', async () => {
    render(<AlertsScreen fetchAlerts={async () => { throw new Error('offline'); }} />);
    expect(await screen.findByText('Could not load alerts')).toBeTruthy();
  });

  test('3d. acknowledging updates the card and the open count', async () => {
    render(<AlertsScreen fetchAlerts={async () => sample()} />);
    expect(await screen.findByText('2 open')).toBeTruthy();
    fireEvent.click(screen.getAllByText('Acknowledge')[0]);
    expect(screen.getByText('1 open')).toBeTruthy();
    expect(screen.getAllByText('Acknowledged')).toHaveLength(2);
  });
});

describe('Part 4: filtering', () => {
  test('4a. FilterBar calls onChange with the option pressed', () => {
    const onChange = vi.fn();
    render(<FilterBar value="all" onChange={onChange} />);
    fireEvent.click(screen.getByText('Open'));
    expect(onChange).toHaveBeenCalledWith('open');
  });

  test('4b. choosing "Open" hides acknowledged alerts', async () => {
    render(<AlertsScreen fetchAlerts={async () => sample()} />);
    await screen.findByText('Gate left open');
    fireEvent.click(screen.getByText('Open'));
    expect(screen.queryByText('Gate left open')).toBeNull();
    expect(screen.getByText('Person at loading dock')).toBeTruthy();
    fireEvent.click(screen.getByText('All'));
    expect(screen.getByText('Gate left open')).toBeTruthy();
  });
});

describe('Part 5 (stretch): auto refresh', () => {
  test('5a. refreshes every 10 seconds and stops after unmount', async () => {
    vi.useFakeTimers();
    const fetchAlerts = vi.fn(async () => sample());
    const { unmount } = render(<AlertsScreen fetchAlerts={fetchAlerts} />);
    await act(async () => { await vi.advanceTimersByTimeAsync(0); });
    expect(fetchAlerts).toHaveBeenCalledTimes(1);
    await act(async () => { await vi.advanceTimersByTimeAsync(10_000); });
    expect(fetchAlerts).toHaveBeenCalledTimes(2);
    unmount();
    await act(async () => { await vi.advanceTimersByTimeAsync(30_000); });
    expect(fetchAlerts).toHaveBeenCalledTimes(2);
  });
});
