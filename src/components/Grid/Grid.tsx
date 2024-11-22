// Theme
import {
    ColDef,
    RowSelectionOptions,
    ValueFormatterParams,
} from 'ag-grid-community'
import { AgGridReact, CustomCellRendererProps } from 'ag-grid-react'
// 기본 스타일
import 'ag-grid-community/styles/ag-grid.css'
// 기본 스타일
import 'ag-grid-community/styles/ag-theme-quartz.css'
import React, { useEffect, useMemo, useState } from 'react'

// 해당 컬럼에 cellRenderer를 선언하고 아래와 같이 함수를 만들어 아이콘을 넣을 수 있음
// const CompanyLogoRenderer = (params: CustomCellRendererProps) => (
//     <span
//         style={{
//             display: 'flex',
//             height: '100%',
//             width: '100%',
//             alignItems: 'center',
//         }}
//     >
//         {params.value && (
//             <img
//                 alt={`${params.value} Flag`}
//                 src={`https://www.ag-grid.com/example-assets/space-company-logos/${params.value.toLowerCase()}.png`}
//                 style={{
//                     display: 'block',
//                     width: '25px',
//                     height: 'auto',
//                     maxHeight: '50%',
//                     marginRight: '12px',
//                     filter: 'brightness(1.1)',
//                 }}
//             />
//         )}
//         <p
//             style={{
//                 textOverflow: 'ellipsis',
//                 overflow: 'hidden',
//                 whiteSpace: 'nowrap',
//             }}
//         >
//             {params.value}
//         </p>
//     </span>
// )

// 해당 컬럼에 cellRenderer를 선언하고 아래와 같이 함수를 만들어 아이콘을 넣을 수 있음
// const MissionResultRenderer = (params: CustomCellRendererProps) => (
//     <span
//         style={{
//             display: 'flex',
//             justifyContent: 'center',
//             height: '100%',
//             alignItems: 'center',
//         }}
//     >
//         {
//             <img
//                 alt={`${params.value}`}
//                 src={`https://www.ag-grid.com/example-assets/icons/${
//                     params.value ? 'tick-in-circle' : 'cross-in-circle'
//                 }.png`}
//                 style={{ width: 'auto', height: 'auto' }}
//             />
//         }
//     </span>
// )

/* Format Date Cells */
// const dateFormatter = (params: ValueFormatterParams): string => {
//     return new Date(params.value).toLocaleDateString('en-us', {
//         weekday: 'long',
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//     })
// }

// Row Data Interface
// interface ResultType {
//     mission: string
//     company: string
//     location: string
//     date: string
//     time: string
//     rocket: string
//     price: number
//     successful: boolean
// }

const rowSelection: RowSelectionOptions = {
    mode: 'multiRow',
    headerCheckbox: false,
}

interface PropsType {
    items: unknown[]
    columns: ColDef[]
    pagination?: boolean
    filter?: boolean
    editable?: boolean
}

// Create new GridExample component
const Grid: React.FC<PropsType> = ({
    items,
    columns,
    pagination = true,
    filter = false,
    editable = false,
}) => {
    // 그리드의 데이터가 들어감 데이터 타입은 직접 정의해서 넣어줌
    // const [rowData, setRowData] = useState<ResultType[]>([])

    // 그리드의 헤더 부분 타입은 ColDef 타입을 import 해서 사용
    // const [colDefs] = useState<ColDef[]>([
    //     {
    //         field: 'mission',
    //         width: 150,
    //     },
    //     {
    //         field: 'company',
    //         width: 130,
    //         // cellRenderer: CompanyLogoRenderer,
    //     },
    //     {
    //         field: 'location',
    //         width: 225,
    //     },
    //     {
    //         field: 'date',
    //         // 데이터 formatter 기능
    //         // valueFormatter: dateFormatter,
    //     },
    //     {
    //         field: 'price',
    //         width: 130,
    //         // dhxgrid에 template 기능이랑 같은듯 ?
    //         // valueFormatter: (params: ValueFormatterParams) => {
    //         //     return '£' + params.value.toLocaleString()
    //         // },
    //     },
    //     {
    //         field: 'successful',
    //         width: 120,
    //         // 아이콘 넣을 수 있는 기능인듯
    //         // cellRenderer: MissionResultRenderer,
    //     },
    //     { field: 'rocket' },
    // ])

    // 더미데이터
    // useEffect(() => {
    //     fetch('https://www.ag-grid.com/example-assets/space-mission-data.json')
    //         .then(result => result.json())
    //         .then(rowData => setRowData(rowData))
    // }, [])

    // defaultColDef라고 그리드의 속성을 사용하면 아래와 같이 filter, editable 기능 사용 가능
    const defaultColDef = useMemo<ColDef>(() => {
        return {
            filter: filter,
            editable: editable,
        }
    }, [])

    // 그리드 event는 gridOptions.d.ts 파일보고 선언 하기

    return (
        <div
            className={'ag-theme-quartz'}
            style={{ width: '100%', height: '100vh' }}
        >
            <AgGridReact
                rowData={items}
                columnDefs={columns}
                defaultColDef={defaultColDef}
                pagination={pagination}
                rowSelection={rowSelection}
                // onSelectionChanged={event => console.log(event)}
                // onRowClicked={event => console.log(event.data)}
                // onCellValueChanged={event =>
                //     console.log(`New Cell Value: ${event.value}`)
                // }
            />
        </div>
    )
}

export default Grid
