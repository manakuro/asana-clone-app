import deepmerge from 'deepmerge';
import type { Query, Response } from './type';

export const data = (
  options?: Response,
  deepMergeOptions?: deepmerge.Options,
): Query =>
  deepmerge<Query>(
    {
      projectIcons: {
        edges: [
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHYRYBS7FW',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGN19AEV0F',
                name: 'play',
                icon: 'play',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHYW9VDGD0',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGN3PERRN2',
                name: 'home',
                icon: 'home',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHYZQ2MHEH',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGN6JZBZCA',
                name: 'moon',
                icon: 'moon',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZ06N4ADE',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGN8BXWAV7',
                name: 'sun',
                icon: 'sun',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZ3J3HDDQ',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGN95HT4T0',
                name: 'menu',
                icon: 'menu',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZ7DDHV4T',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNCHM1JYJ',
                name: 'codeAlt',
                icon: 'codeAlt',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZ9TX4XW3',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNDHSGCV0',
                name: 'rocket',
                icon: 'rocket',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZDREKKW0',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNF3KAGEE',
                name: 'idCard',
                icon: 'idCard',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZF7JA9TD',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNG3AVMAP',
                name: 'trashAlt',
                icon: 'trashAlt',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZGRJKRJ5',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNJ83Y3BZ',
                name: 'task',
                icon: 'task',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZHWSAH0Y',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNKK74HNV',
                name: 'bell',
                icon: 'bell',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZNTKMFZ4',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNPZMHXSE',
                name: 'notification',
                icon: 'notification',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZSC3FWD6',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNS7AJT0D',
                name: 'barChart',
                icon: 'barChart',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZTMD4PZF',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNW7NJY67',
                name: 'bookOpen',
                icon: 'bookOpen',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNHZWV4JSWW',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGNXAS1VVK',
                name: 'layerPlus',
                icon: 'layerPlus',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNJ00P4RE72',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGP0P2J8VE',
                name: 'mobile',
                icon: 'mobile',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNJ015CQTDE',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGP101FBSJ',
                name: 'movie',
                icon: 'movie',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNJ02W0ST0Z',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGP43A6B6M',
                name: 'shapePolygon',
                icon: 'shapePolygon',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNJ047Z6YB2',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGP4PCTV5H',
                name: 'spreadsheet',
                icon: 'spreadsheet',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
          {
            node: {
              id: '0AK01GK0BWAVC6X7D4HNJ05P8HK2B',
              icon: {
                id: '0AF01GK0BWAPSBC1H9AVGP5T3D1TN',
                name: 'layout',
                icon: 'layout',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:39+09:00',
              updatedAt: '2022-11-29T09:16:39+09:00',
            },
          },
        ],
      },
    },
    (options || {}) as Query,
    {
      arrayMerge(target: any[], source: any[]): any[] {
        if (!source.length) return source;

        return [...target, ...source];
      },
      ...deepMergeOptions,
    },
  );
