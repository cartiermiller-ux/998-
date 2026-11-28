/* Minimal ADO test via COM IDispatch (C, mingw-w64 i686) */
#include <windows.h>
#include <objbase.h>
#include <stdio.h>
#include <wchar.h>

static void print_hresult(HRESULT hr) {
    wprintf(L"HRESULT=0x%08lx\n", (unsigned long)hr);
    IErrorInfo *ei = NULL;
    if (SUCCEEDED(GetErrorInfo(0, &ei)) && ei) {
        BSTR desc = NULL, src = NULL;
        ei->lpVtbl->GetDescription(ei, &desc);
        ei->lpVtbl->GetSource(ei, &src);
        wprintf(L"  Source: %ls\n  Desc: %ls\n", src ? src : L"(null)", desc ? desc : L"(null)");
        if (desc) SysFreeString(desc);
        if (src) SysFreeString(src);
        ei->lpVtbl->Release(ei);
    }
}

int wmain(int argc, wchar_t **argv) {
    if (argc < 2) { wprintf(L"usage: test_ado.exe \"connstr\" [user] [pwd]\n"); return 2; }
    HRESULT hr = CoInitializeEx(NULL, COINIT_APARTMENTTHREADED);
    wprintf(L"CoInitialize hr=0x%08lx\n", (unsigned long)hr);

    CLSID clsid;
    hr = CLSIDFromProgID(L"ADODB.Connection", &clsid);
    wprintf(L"CLSIDFromProgID(ADODB.Connection) hr=0x%08lx\n", (unsigned long)hr);
    if (FAILED(hr)) return 3;

    IDispatch *disp = NULL;
    hr = CoCreateInstance(&clsid, NULL, CLSCTX_INPROC_SERVER, &IID_IDispatch, (void**)&disp);
    wprintf(L"CoCreateInstance(Connection) hr=0x%08lx\n", (unsigned long)hr);
    if (FAILED(hr)) { print_hresult(hr); return 4; }

    LPOLESTR names[1];
    names[0] = L"Open";
    DISPID dispid = 0;
    hr = disp->lpVtbl->GetIDsOfNames(disp, &IID_NULL, names, 1, LOCALE_USER_DEFAULT, &dispid);
    wprintf(L"GetIDsOfNames(Open) hr=0x%08lx dispid=%ld\n", (unsigned long)hr, (long)dispid);

    BSTR bstrConn = SysAllocString(argv[1]);
    BSTR bstrUser = (argc > 2) ? SysAllocString(argv[2]) : NULL;
    BSTR bstrPwd  = (argc > 3) ? SysAllocString(argv[3]) : NULL;
    VARIANTARG args[4];
    DISPPARAMS dp;
    memset(args, 0, sizeof(args));
    /* DISPPARAMS args are in REVERSE order: last param first */
    args[0].vt = VT_I2;   args[0].iVal = 0;          /* Options */
    args[1].vt = VT_BSTR; args[1].bstrVal = bstrPwd; /* Password */
    args[2].vt = VT_BSTR; args[2].bstrVal = bstrUser;/* UserID */
    args[3].vt = VT_BSTR; args[3].bstrVal = bstrConn;/* ConnectionString */
    dp.rgvarg = args;
    dp.cArgs = 4;
    dp.rgdispidNamedArgs = NULL;
    dp.cNamedArgs = 0;

    hr = disp->lpVtbl->Invoke(disp, dispid, &IID_NULL, LOCALE_USER_DEFAULT, DISPATCH_METHOD, &dp, NULL, NULL, NULL);
    wprintf(L"Open() hr=0x%08lx\n", (unsigned long)hr);
    if (SUCCEEDED(hr)) wprintf(L"ADO CONNECT OK\n");
    else print_hresult(hr);
    if (bstrConn) SysFreeString(bstrConn);
    if (bstrUser) SysFreeString(bstrUser);
    if (bstrPwd) SysFreeString(bstrPwd);
    disp->lpVtbl->Release(disp);
    CoUninitialize();
    return SUCCEEDED(hr) ? 0 : 5;
}
