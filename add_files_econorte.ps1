Set-Content "C:\Users\guzma\source\repos\ECONORTE MOVIL\Components\Shared\App.razor" @"
<Router AppAssembly='@typeof(App).Assembly'>
    <Found Context='routeData'>
        <RouteView RouteData='@routeData' DefaultLayout='@typeof(MainLayout)' />
    </Found>
    <NotFound><h3>Ruta no encontrada.</h3></NotFound>
</Router>
"@ -Encoding UTF8
