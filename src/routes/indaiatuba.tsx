import { createFileRoute } from '@tanstack/react-router';
import { UnitPage, unitHead } from '../components/unit/UnitPage';
import { UNITS } from '../lib/units';

export const Route = createFileRoute('/indaiatuba')({
  head: () => unitHead(UNITS.indaiatuba),
  component: () => <UnitPage unit={UNITS.indaiatuba} />,
});
