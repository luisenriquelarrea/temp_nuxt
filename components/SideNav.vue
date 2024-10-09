<template>
    <!-- <div>
        <aside class="menu my-nav no-print">
            <p class="menu-label">
                General
            </p>
            <ul class="menu-list">
                <li v-for="seccion in seccion_menu" :key="seccion.id">
                    <NuxtLink :to="{
                            name: seccion.descripcion,
                        }" 
                        class="router-link-active has-icon" >
                        <span class="icon"><i class="mdi mdi-desktop-mac"></i></span>
                        <span class="menu-item-label"> {{ seccion.navbarLabel }} </span>
                    </NuxtLink>
                </li>
            </ul>
            <button class="button is-danger" @click="logout">Log out</button>
        </aside>
    </div> -->
    <div>
    <div class="w3-bar w3-top w3-deep-orange w3-large my-top-bar">
                <!--<button
                    @click="w3Open"
                    class="w3-bar-item w3-button w3-hover-none w3-hover-text-light-grey">
                    <i class="fa fa-bars"></i> Menu
                </button>-->
                <span class="w3-bar-item w3-right">contpp nuxt3</span>
            </div>
            <nav class="w3-sidebar my-sidebar" id="mySidebar">
                <div class="w3-container w3-row">
                    <div class="w3-col s3">
                        <!--<Image 
                            src="/logo.png" 
                            width={40}
                            height={60} 
                            alt="Logo"
                            loading="eager" 
                            priority={true} /> -->
                    </div>
                    <div class="w3-col s9 w3-bar">
                        <span>Bienvenido, <strong>{{ credentials.username }}</strong></span><br/>
                        <a href="#" class="w3-bar-item w3-button"><i class="fa fa-envelope"></i></a>
                        <a href="#" class="w3-bar-item w3-button"><i class="fa fa-user"></i></a>
                        <a href="#" @click="logout" class="w3-bar-item w3-button"><i class="fa fa-power-off"></i></a>
                    </div>
                </div>
                <hr></hr>
                <div class="w3-bar-block">
                    <AccordionComponent 
                        :credentials="credentials" />
                </div>
            </nav>

            <div class="w3-overlay w3-hide-large w3-animate-opacity" @click="w3Close" title="close side menu" id="myOverlay"></div>
        </div>
</template>

<script setup lang="ts">
    const attrs = useAttrs();
    //const credentials: any = attrs.credentials;
    const useAuth = useAuthenticationStore();
    const credentials:any = useAuth.credentials;
    if(credentials === null)
        navigateTo('/login');
    
    

    // Get the Sidebar
    var mySidebar = ref(null);
    var myMain = ref(null);

    // Get the DIV with overlay effect
    var overlayBg = ref(null);

    // Toggle between showing and hiding the sidebar, and add overlay effect
    const w3Open = () => {
        /*if (mySidebar.style.display === 'block')
            w3Close();
        else{
            mySidebar!.style.width = '280px';
            myMain!.style.marginLeft = '280px';
            mySidebar!.style.display = 'block';
            overlayBg!.style.display = "block";
        }*/
    }

    // Close the sidebar with the close button
    const w3Close = () => {
        /*mySidebar!.style.width = '0';
        myMain!.style.marginLeft = '0';
        mySidebar!.style.display = "none";
        overlayBg!.style.display = "none";*/
    }

    const logout = () => {
        const useAuth = useAuthenticationStore();
        useAuth.credentials = null;
        navigateTo('/');
    };
</script>