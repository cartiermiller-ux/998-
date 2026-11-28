// Minimal ODBC connectivity/interop tester (Windows x86, no import lib needed)
// Build: i686-w64-mingw32-gcc -O1 -o test_odbc.exe test_odbc.c
// Usage: test_odbc.exe "<connection string>" [sql]
#include <windows.h>
#include <stdio.h>
#include <stdlib.h>
#include <wchar.h>

typedef short RET;
typedef short SMALLINT_T;
typedef int INT_T;
typedef unsigned short USMALLINT_T;
typedef void* HANDLE_T;
typedef void* POINTER_T;
typedef wchar_t WCHAR_T;

#define H_ENV 1
#define H_DBC 2
#define H_STMT 3
#define ATTR_ODBC_VERSION 200
#define OV_ODBC3 3
#define DRIVER_NOPROMPT 0
#define NTS (-3)
#define C_LONG 4
#define C_WCHAR (-8)
#define PARAM_INPUT 1
#define PARAM_OUTPUT 2
#define SQL_INTEGER_T 4
#define SQL_NULL_DATA (-1)
#define SUCCESS 0
#define SUCCESS_WITH_INFO 1
#define NO_DATA 100

#ifdef DIRECT_ODBC
// direct import via -lodbc32 (mingw import lib) - bypass LoadLibrary
extern RET __stdcall SQLAllocHandle(SMALLINT_T, HANDLE_T, HANDLE_T*);
extern RET __stdcall SQLSetEnvAttr(HANDLE_T, INT_T, POINTER_T, INT_T);
extern RET __stdcall SQLDriverConnectW(HANDLE_T, HWND, WCHAR_T*, SMALLINT_T, WCHAR_T*, SMALLINT_T, SMALLINT_T*, USMALLINT_T);
extern RET __stdcall SQLExecDirectW(HANDLE_T, WCHAR_T*, INT_T);
extern RET __stdcall SQLPrepareW(HANDLE_T, WCHAR_T*, INT_T);
extern RET __stdcall SQLExecute(HANDLE_T);
extern RET __stdcall SQLBindParameter(HANDLE_T, USMALLINT_T, SMALLINT_T, SMALLINT_T, SMALLINT_T, unsigned long, SMALLINT_T, POINTER_T, INT_T, INT_T*);
extern RET __stdcall SQLFetch(HANDLE_T);
extern RET __stdcall SQLGetData(HANDLE_T, USMALLINT_T, SMALLINT_T, POINTER_T, INT_T, INT_T*);
extern RET __stdcall SQLNumResultCols(HANDLE_T, SMALLINT_T*);
extern RET __stdcall SQLGetDiagRecW(SMALLINT_T, HANDLE_T, SMALLINT_T, WCHAR_T*, INT_T*, WCHAR_T*, SMALLINT_T, SMALLINT_T*);
extern RET __stdcall SQLFreeHandle(SMALLINT_T, HANDLE_T);
extern RET __stdcall SQLDisconnect(HANDLE_T);
#endif
typedef RET (__stdcall *fn_AllocHandle)(SMALLINT_T, HANDLE_T, HANDLE_T*);
typedef RET (__stdcall *fn_SetEnvAttr)(HANDLE_T, INT_T, POINTER_T, INT_T);
typedef RET (__stdcall *fn_DriverConnectW)(HANDLE_T, HWND, WCHAR_T*, SMALLINT_T, WCHAR_T*, SMALLINT_T, SMALLINT_T*, USMALLINT_T);
typedef RET (__stdcall *fn_ExecDirectW)(HANDLE_T, WCHAR_T*, INT_T);
typedef RET (__stdcall *fn_PrepareW)(HANDLE_T, WCHAR_T*, INT_T);
typedef RET (__stdcall *fn_Execute)(HANDLE_T);
typedef RET (__stdcall *fn_BindParameter)(HANDLE_T, USMALLINT_T, SMALLINT_T, SMALLINT_T, SMALLINT_T, unsigned long, SMALLINT_T, POINTER_T, INT_T, INT_T*);
typedef RET (__stdcall *fn_Fetch)(HANDLE_T);
typedef RET (__stdcall *fn_GetData)(HANDLE_T, USMALLINT_T, SMALLINT_T, POINTER_T, INT_T, INT_T*);
typedef RET (__stdcall *fn_NumResultCols)(HANDLE_T, SMALLINT_T*);
typedef RET (__stdcall *fn_GetDiagRecW)(SMALLINT_T, HANDLE_T, SMALLINT_T, WCHAR_T*, INT_T*, WCHAR_T*, SMALLINT_T, SMALLINT_T*);
typedef RET (__stdcall *fn_FreeHandle)(SMALLINT_T, HANDLE_T);
typedef RET (__stdcall *fn_Disconnect)(HANDLE_T);
typedef RET (__stdcall *fn_EndTran)(SMALLINT_T, HANDLE_T, SMALLINT_T);

static fn_AllocHandle pAllocHandle;
static fn_SetEnvAttr pSetEnvAttr;
static fn_DriverConnectW pDriverConnectW;
static fn_ExecDirectW pExecDirectW;
static fn_PrepareW pPrepareW;
static fn_Execute pExecute;
static fn_BindParameter pBindParameter;
static fn_Fetch pFetch;
static fn_GetData pGetData;
static fn_NumResultCols pNumResultCols;
static fn_GetDiagRecW pGetDiagRecW;
static fn_FreeHandle pFreeHandle;
static fn_Disconnect pDisconnect;

static void print_diag(SMALLINT_T type, HANDLE_T h) {
    WCHAR_T state[8], msg[1024];
    INT_T native = 0;
    SMALLINT_T len = 0;
    SMALLINT_T rec = 1;
    while (pGetDiagRecW(type, h, rec, state, &native, msg, 1024, &len) == SUCCESS) {
        char mb[2048];
        WideCharToMultiByte(CP_UTF8, 0, msg, -1, mb, sizeof(mb), NULL, NULL);
        wprintf(L"    DIAG[%d] state=%ls native=%d msg=%ls\n", rec, state, native, msg);
        rec++;
    }
}

static void check(const char* what, RET rc, SMALLINT_T type, HANDLE_T h) {
    printf("  [%s] rc=%d\n", what, (int)rc);
    if (rc != SUCCESS && rc != SUCCESS_WITH_INFO) print_diag(type, h);
}

int main(int argc, char** argv) {
    if (argc < 2) { printf("usage: test_odbc.exe \"connstr\"\n"); return 2; }
#ifdef DIRECT_ODBC
    HMODULE mod = (HMODULE)1;
    printf("direct-linked odbc32 imports\n");
#else
    HMODULE mod = LoadLibraryW(L"odbc32.dll");
    if (!mod) { printf("LoadLibrary(odbc32) FAILED %lu\n", GetLastError()); return 3; }
#endif
#ifdef DIRECT_ODBC
    pAllocHandle = (fn_AllocHandle)SQLAllocHandle;
    pSetEnvAttr = (fn_SetEnvAttr)SQLSetEnvAttr;
    pDriverConnectW = (fn_DriverConnectW)SQLDriverConnectW;
    pExecDirectW = (fn_ExecDirectW)SQLExecDirectW;
    pPrepareW = (fn_PrepareW)SQLPrepareW;
    pExecute = (fn_Execute)SQLExecute;
    pBindParameter = (fn_BindParameter)SQLBindParameter;
    pFetch = (fn_Fetch)SQLFetch;
    pGetData = (fn_GetData)SQLGetData;
    pNumResultCols = (fn_NumResultCols)SQLNumResultCols;
    pGetDiagRecW = (fn_GetDiagRecW)SQLGetDiagRecW;
    pFreeHandle = (fn_FreeHandle)SQLFreeHandle;
    pDisconnect = (fn_Disconnect)SQLDisconnect;
#else
    pAllocHandle = (fn_AllocHandle)GetProcAddress(mod, "SQLAllocHandle");
#endif
#ifndef DIRECT_ODBC
    pSetEnvAttr = (fn_SetEnvAttr)GetProcAddress(mod, "SQLSetEnvAttr");
    pDriverConnectW = (fn_DriverConnectW)GetProcAddress(mod, "SQLDriverConnectW");
    pExecDirectW = (fn_ExecDirectW)GetProcAddress(mod, "SQLExecDirectW");
    pPrepareW = (fn_PrepareW)GetProcAddress(mod, "SQLPrepareW");
    pExecute = (fn_Execute)GetProcAddress(mod, "SQLExecute");
    pBindParameter = (fn_BindParameter)GetProcAddress(mod, "SQLBindParameter");
    pFetch = (fn_Fetch)GetProcAddress(mod, "SQLFetch");
    pGetData = (fn_GetData)GetProcAddress(mod, "SQLGetData");
    pNumResultCols = (fn_NumResultCols)GetProcAddress(mod, "SQLNumResultCols");
    pGetDiagRecW = (fn_GetDiagRecW)GetProcAddress(mod, "SQLGetDiagRecW");
    pFreeHandle = (fn_FreeHandle)GetProcAddress(mod, "SQLFreeHandle");
    pDisconnect = (fn_Disconnect)GetProcAddress(mod, "SQLDisconnect");
#endif
    if (!pAllocHandle || !pDriverConnectW || !pGetDiagRecW) { printf("missing ODBC exports\n"); return 3; }
    printf("odbc32 loaded: %p\n", mod);

    WCHAR_T wconn[1024];
    MultiByteToWideChar(CP_UTF8, 0, argv[1], -1, wconn, 1024);

    HANDLE_T env = NULL, dbc = NULL, stmt = NULL;
    RET rc = pAllocHandle(H_ENV, NULL, &env); check("SQLAllocHandle(ENV)", rc, H_ENV, env);
    if (rc != SUCCESS && rc != SUCCESS_WITH_INFO) return 4;
    rc = pSetEnvAttr(env, ATTR_ODBC_VERSION, (POINTER_T)(ULONG_PTR)OV_ODBC3, 0); check("SQLSetEnvAttr(ODBC3)", rc, H_ENV, env);
    rc = pAllocHandle(H_DBC, env, &dbc); check("SQLAllocHandle(DBC)", rc, H_ENV, env);
    if (rc != SUCCESS && rc != SUCCESS_WITH_INFO) return 5;
    WCHAR_T out[1024]; SMALLINT_T outlen = 0;
    rc = pDriverConnectW(dbc, NULL, wconn, NTS, out, 1024, &outlen, DRIVER_NOPROMPT);
    check("SQLDriverConnectW", rc, H_DBC, dbc);
    if (rc != SUCCESS && rc != SUCCESS_WITH_INFO) {
        printf("CONNECT FAILED\n");
        print_diag(H_DBC, dbc);
        return 6;
    }
    printf("CONNECTED OK\n");

    // 1) simple batch query
    rc = pAllocHandle(H_STMT, dbc, &stmt); check("alloc stmt", rc, H_DBC, dbc);
    rc = pExecDirectW(stmt, L"SELECT COUNT(*) FROM GameRoomInfo", NTS);
    check("execdirect SELECT COUNT(*) FROM GameRoomInfo", rc, H_STMT, stmt);
    if (rc == SUCCESS || rc == SUCCESS_WITH_INFO) {
        SMALLINT_T ncol = 0;
        pNumResultCols(stmt, &ncol);
        printf("    cols=%d\n", ncol);
        if (pFetch(stmt) == SUCCESS) {
            char buf[128] = {0}; INT_T ind = 0;
            pGetData(stmt, 1, 1 /*C_CHAR*/, buf, sizeof(buf)-1, &ind);
            printf("    COUNT=%s\n", buf);
        }
        pFreeHandle(H_STMT, stmt); stmt = NULL;
    } else { print_diag(H_STMT, stmt); pFreeHandle(H_STMT, stmt); stmt = NULL; }

    // 2) parameterized query (same path ADO uses for proc params)
    rc = pAllocHandle(H_STMT, dbc, &stmt); check("alloc stmt2", rc, H_DBC, dbc);
    rc = pPrepareW(stmt, L"SELECT ServerID, ServerName FROM GameRoomInfo WHERE KindID=?", NTS);
    check("prepare param query", rc, H_STMT, stmt);
    if (rc == SUCCESS || rc == SUCCESS_WITH_INFO) {
        INT_T kindid = 3400; INT_T ind = 0;
        rc = pBindParameter(stmt, 1, PARAM_INPUT, C_LONG, SQL_INTEGER_T, 0, 0, &kindid, 0, &ind);
        check("bind int param", rc, H_STMT, stmt);
        rc = pExecute(stmt); check("execute param query", rc, H_STMT, stmt);
        if (rc == SUCCESS || rc == SUCCESS_WITH_INFO) {
            INT_T i, n = 0;
            while (pFetch(stmt) == SUCCESS && n < 3) {
                INT_T sid = 0; WCHAR_T name[256] = {0}; INT_T ni = 0;
                pGetData(stmt, 1, C_LONG, &sid, 0, &ind);
                pGetData(stmt, 2, C_WCHAR, name, sizeof(name)-2, &ni);
                wprintf(L"    row: ServerID=%d ServerName=%ls\n", sid, name);
                n++;
            }
            printf("    param rows=%d\n", n);
        } else { print_diag(H_STMT, stmt); }
        pFreeHandle(H_STMT, stmt); stmt = NULL;
    } else { print_diag(H_STMT, stmt); pFreeHandle(H_STMT, stmt); stmt = NULL; }

    // 3) stored procedure via {call ...} with 3 params (mirror ADO)
    rc = pAllocHandle(H_STMT, dbc, &stmt); check("alloc stmt3", rc, H_DBC, dbc);
    rc = pPrepareW(stmt, L"{call GSP_GS_LoadGameRoomItem(?, ?, ?)}", NTS);
    check("prepare {call proc}", rc, H_STMT, stmt);
    if (rc == SUCCESS || rc == SUCCESS_WITH_INFO) {
        INT_T serverid = 470; INT_T i1 = 0;
        WCHAR_T machine[65]; wmemset(machine, L'1', 64); machine[64] = 0; INT_T im = 0;
        WCHAR_T errdesc[256] = {0}; INT_T ie = 0;
        rc = pBindParameter(stmt, 1, PARAM_INPUT, C_LONG, SQL_INTEGER_T, 0, 0, &serverid, 0, &i1);
        check("bind p1", rc, H_STMT, stmt);
        rc = pBindParameter(stmt, 2, PARAM_INPUT, C_WCHAR, -9 /*SQL_WCHAR*/, 64, 0, machine, 0, &im);
        check("bind p2", rc, H_STMT, stmt);
        rc = pBindParameter(stmt, 3, PARAM_OUTPUT, C_WCHAR, -9, 254, 0, errdesc, 256, &ie);
        check("bind p3(out)", rc, H_STMT, stmt);
        rc = pExecute(stmt); check("execute {call proc}", rc, H_STMT, stmt);
        if (rc == SUCCESS || rc == SUCCESS_WITH_INFO) {
            SMALLINT_T ncol = 0; pNumResultCols(stmt, &ncol);
            printf("    proc result cols=%d\n", ncol);
            INT_T n = 0;
            while (pFetch(stmt) == SUCCESS && n < 2) { n++; }
            printf("    proc fetched rows=%d\n", n);
            if (ie > 0) wprintf(L"    out errdesc=%ls\n", errdesc);
        } else { print_diag(H_STMT, stmt); }
        pFreeHandle(H_STMT, stmt); stmt = NULL;
    } else { print_diag(H_STMT, stmt); pFreeHandle(H_STMT, stmt); stmt = NULL; }

    pDisconnect(dbc);
    pFreeHandle(H_DBC, dbc);
    pFreeHandle(H_ENV, env);
    printf("DONE\n");
    return 0;
}

