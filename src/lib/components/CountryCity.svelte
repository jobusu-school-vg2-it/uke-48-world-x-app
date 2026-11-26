<script lang="ts">
    interface Props {
        name: string;
        district: string;
    }

    let { name, district }: Props = $props();
</script>

<li class="wrapper">
    <p class="name">{name}</p>
    <div class="label-value-wrapper">
        <p class="label">District</p>
        <p class="value">{district}</p>
    </div>
</li>

<style>
    
</style>
