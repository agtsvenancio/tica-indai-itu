import { createFileRoute } from '@tanstack/react-router';
import { UnitPage, unitHead } from '../components/unit/UnitPage';
import { UNITS } from '../lib/units';

export const Route = createFileRoute('/')({
  head: () => unitHead(UNITS.itu),
  component: () => <UnitPage unit={UNITS.itu} />,
});
