// Theme
import {
    ColDef,
    RowSelectionOptions,
    SelectionChangedEvent,
} from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import React, { useMemo } from 'react'
import { AG_GRID_LOCALE_KO } from './ag-grid-locale-kr'
// 기본 스타일
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'

interface PropsType {
    items: unknown[]
    columns: ColDef[]
    selectMode?: 'singleRow' | 'multiRow'
    headerCheckbox?: boolean
    pagination?: boolean
    filter?: boolean
    editable?: boolean
    resizable?: boolean
    onselectionchange?: (row: unknown[]) => void
}

// Create new GridExample component
const Grid: React.FC<PropsType> = ({
    items,
    columns,
    selectMode = 'singleRow',
    headerCheckbox = false,
    pagination = true,
    filter = false,
    editable = false,
    resizable = false,
    onselectionchange,
}) => {
    // 그리드 옵션 정의
    const defaultColDef = useMemo<ColDef>(() => {
        return {
            filter: filter,
            editable: editable,
            cellStyle: { textAlign: 'center' },
            resizable: resizable,
        }
    }, [filter, editable, resizable]) // 의존성 배열 추가

    // 그리드 row selection 옵션
    const rowSelection: RowSelectionOptions = {
        mode: selectMode,
        headerCheckbox: headerCheckbox,
    }

    // 그리드가 준비 됐을 때 헤더 width 자동 조절
    const onGridReady = (params: any) => {
        params.api.sizeColumnsToFit()
    }

    const handleSelectionChanged = (event: SelectionChangedEvent) => {
        const row = event.api.getSelectedRows()
        onselectionchange?.(row)
    }

    return (
        <div
            className={'ag-theme-quartz'}
            style={{ width: '100%', height: '630px' }}
        >
            <AgGridReact
                rowData={items}
                columnDefs={columns}
                defaultColDef={defaultColDef}
                pagination={pagination}
                rowSelection={rowSelection}
                localeText={AG_GRID_LOCALE_KO}
                onGridReady={onGridReady}
                onSelectionChanged={handleSelectionChanged}
            />
        </div>
    )
}

export default Grid
