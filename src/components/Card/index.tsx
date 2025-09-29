import { Play } from 'lucide-react';
import { useState } from 'react';

import CARD_IMG from '@/assets/images/card-img.png';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx';
import { Category } from '@/types/categories';
import SurveyDetail from '@/pages/Survey/SurveyDetail.tsx';
// import { useAsset } from '@/hooks/useAsset';

interface Props {
  data: Category;
}

export default function CardCustom({ data }: Readonly<Props>) {
  // const { data: img } = useAsset(data?.code);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        className="group relative h-full w-full gap-0 rounded-none border border-transparent bg-zinc-900 p-0 text-white hover:border-[#F87D30]"
      >
        <div className="absolute -top-[1px] -left-[1px] z-10 h-4 w-[18px] bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)] group-hover:h-[17px] group-hover:w-[19px] group-hover:bg-[#F87D30]" />
        <div className="absolute -top-[6px] -left-[2px] z-20 h-4 w-[19px] bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)] group-hover:h-[20.5px] group-hover:w-[22px]" />
        <div className="relative h-full w-full overflow-hidden md:min-h-[155px]">
          <img
            // src={CARD_IMG || img}
            src={CARD_IMG}
            alt="card-image"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="h-full p-3 md:min-h-[142px] md:p-4">
          <CardHeader className="p-0">
            <CardTitle className="text-xs md:text-base">{data.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-0">
            {/* <p className="line-clamp-2 text-xs text-zinc-400">
              {data.description}
            </p> */}
            <div className="flex flex-wrap gap-2">
              {data.tags.map(t => (
                <span
                  key={t}
                  className="font-acromono bg-zinc-800 px-2 py-1 text-xs tracking-wide"
                >
                  {t}
                </span>
              ))}
            </div>
          </CardContent>
        </div>

        <div className="absolute right-0 bottom-0">
          <div className="z-0 h-[32px] w-[37px] [clip-path:polygon(100%_0,100%_100%,0_100%)] group-hover:bg-orange-500" />
          <div className="absolute right-[3px] bottom-[2px] z-10 flex items-center justify-center">
            <Play
              size={16}
              className="hidden text-zinc-950 group-hover:block"
            />
          </div>
        </div>
      </Card>

      <SurveyDetail
        data={data}
        open={open}
        onOpenChange={() => setOpen(false)}
      />
    </>
  );
}
