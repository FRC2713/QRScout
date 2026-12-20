import { useQRScoutState } from '@/store/store';
import { isMissing } from '@/util/columns';
import { Info, TriangleAlert } from 'lucide-react';
import React from 'react';
import { Card, CardContent } from '../ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';

export interface InputCardProps {
  title: string;
  required: boolean;
  code: string;
  description?: string;
}

export default function InputCard(
  props: React.PropsWithChildren<InputCardProps>,
) {
  const missing = useQRScoutState(
    state =>
      props.required &&
      isMissing(state.fieldValues.find(f => f.code === props.code)?.value),
  );

  return (
    <Card>
      <div className="flex justify-between bg-secondary px-1 items-center rounded-t-xl">
        <div className="flex gap-2 ">
          {missing && (
            <TriangleAlert className="text-primary animate-pulse size-4" />
          )}
          <h1 className="capitalize text-secondary-foreground text-sm">
            {props.title.toUpperCase()}
          </h1>
        </div>
        {props.description && (
          <Dialog>
            <DialogTrigger asChild>
              <Info className="text-secondary-foreground size-4" />
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>{props.title}</DialogTitle>
              <DialogDescription>{props.description}</DialogDescription>
            </DialogContent>
          </Dialog>
        )}
      </div>
      <CardContent className="p-0">{props.children}</CardContent>
    </Card>
  );
}
