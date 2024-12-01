// Theme
import { ColDef, RowSelectionOptions } from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import React, { useMemo } from 'react'
import agGridLocale from './agGrid.json'
// 기본 스타일
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'

// agGrid 한글화 파일
const AG_GRID_KO_LOCALE = agGridLocale

interface PropsType {
    items: unknown[]
    columns: ColDef[]
    selectMode?: 'singleRow' | 'multiRow'
    headerCheckbox?: boolean
    pagination?: boolean
    filter?: boolean
    editable?: boolean
}

// Create new GridExample component
const Grid: React.FC<PropsType> = ({
    items,
    columns,
    selectMode = 'multiRow',
    headerCheckbox = false,
    pagination = true,
    filter = false,
    editable = false,
}) => {
    // defaultColDef라고 그리드의 속성을 사용하면 아래와 같이 filter, editable 기능 사용 가능
    const defaultColDef = useMemo<ColDef>(() => {
        return {
            filter: filter,
            editable: editable,
        }
    }, [])

    // 그리그 row selection 옵션
    const rowSelection: RowSelectionOptions = {
        mode: selectMode,
        headerCheckbox: headerCheckbox,
    }

    // 그리드 event는 gridOptions.d.ts 파일보고 선언 하기

    return (
        <div
            className={'ag-theme-quartz'}
            style={{ width: '100%', height: '100vh', padding: '40px' }}
        >
            <AgGridReact
                rowData={items}
                columnDefs={columns}
                defaultColDef={defaultColDef}
                pagination={pagination}
                rowSelection={rowSelection}
                localeText={AG_GRID_KO_LOCALE}
            />
        </div>
    )
}

export default Grid
